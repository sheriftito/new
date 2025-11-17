import { MetricCard } from '@/components/MetricCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Users, FileText, Ship, TrendingUp, Wallet } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

// TODO: remove mock functionality
const monthlyData = [
  { month: 'يناير', revenue: 45000, expenses: 32000 },
  { month: 'فبراير', revenue: 52000, expenses: 35000 },
  { month: 'مارس', revenue: 48000, expenses: 33000 },
  { month: 'أبريل', revenue: 61000, expenses: 38000 },
  { month: 'مايو', revenue: 55000, expenses: 36000 },
  { month: 'يونيو', revenue: 67000, expenses: 40000 },
];

const recentInvoices = [
  { id: 'EX-2024-0123', customer: 'شركة النقل الدولي', amount: '15,500 ر.س', status: 'مدفوعة' },
  { id: 'IM-2024-0456', customer: 'مؤسسة التجارة العامة', amount: '28,300 ر.س', status: 'معلقة' },
  { id: 'TR-2024-0789', customer: 'شركة الشحن السريع', amount: '12,750 ر.س', status: 'مدفوعة' },
  { id: 'FR-2024-0321', customer: 'مكتب الاستيراد والتصدير', amount: '9,200 ر.س', status: 'معلقة' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-2">لوحة التحكم</h1>
        <p className="text-muted-foreground">نظرة عامة على العمليات الجمركية</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="إجمالي الإيرادات"
          value="348,500 ر.س"
          icon={DollarSign}
          iconColor="bg-green-600"
          trend={{ value: '+12.5%', isPositive: true }}
        />
        <MetricCard
          title="عدد العملاء"
          value="1,234"
          icon={Users}
          iconColor="bg-blue-600"
          trend={{ value: '+8.2%', isPositive: true }}
        />
        <MetricCard
          title="الفواتير الشهرية"
          value="456"
          icon={FileText}
          iconColor="bg-purple-600"
          trend={{ value: '-3.1%', isPositive: false }}
        />
        <MetricCard
          title="رصيد الخزنة"
          value="125,750 ر.س"
          icon={Wallet}
          iconColor="bg-orange-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>الإيرادات والمصروفات الشهرية</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="hsl(var(--chart-1))" name="الإيرادات" />
                <Bar dataKey="expenses" fill="hsl(var(--chart-3))" name="المصروفات" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>أحدث الفواتير</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentInvoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex items-center justify-between p-3 rounded-md border hover-elevate active-elevate-2"
                >
                  <div className="text-right flex-1">
                    <p className="font-medium">{invoice.customer}</p>
                    <p className="text-sm text-muted-foreground">{invoice.id}</p>
                  </div>
                  <div className="text-left">
                    <p className="font-semibold" dir="ltr">{invoice.amount}</p>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        invoice.status === 'مدفوعة'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {invoice.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
