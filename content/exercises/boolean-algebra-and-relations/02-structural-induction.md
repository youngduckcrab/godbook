---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[식 하나를 끝까지 읽기]
$V = \{x, y, z\}$이고 $u = (((x \times x) + y) \times (y + (x \times z)))$라 하자. 값 정하기 $a$는 $a(x) = 3$, $a(y) = -2$, $a(z) = 5$이다.

1. [[unique-readability-of-parenthesized-expressions|괄호를 친 식의 유일한 읽기]]의 (3)으로 $u$의 바깥 연산 기호를 찾아라. 몇 번째 기호인가?
2. $\operatorname{val}_a(u)$, 깊이 $d(u)$, 변수가 나오는 자리의 개수 $L(u)$, 연산 기호가 나오는 자리의 개수 $N(u)$, 길이를 구하라.
:::

:::solution
**1.** 첫 괄호를 빼고 그다음 기호부터 괄호의 차(여는 괄호의 개수에서 닫는 괄호의 개수를 뺀 것)를 센다.

| 기호 | 거기까지의 차 |
|---|---|
| $\texttt{(}$ | 1 |
| $\texttt{(}$ | 2 |
| $x$ | 2 |
| $\times$ | 2 |
| $x$ | 2 |
| $\texttt{)}$ | 1 |
| $+$ | 1 |
| $y$ | 1 |
| $\texttt{)}$ | 0 |

아홉째 기호에서 처음으로 $0$이 되므로 왼쪽 식은 $((x \times x) + y)$이고, 바로 다음 기호 $\times$가 바깥 연산 기호이다. 지운 첫 괄호까지 세면 $1 + 9 + 1 = 11$번째 기호이다.

**2.** [[functions-on-parenthesized-expressions|식 위의 재귀 함수]]의 (2)와 (3)으로 안쪽부터 계산한다.

| 식 | $\operatorname{val}_a$ | $d$ | $L$ | $N$ |
|---|---|---|---|---|
| $(x \times x)$ | $3 \cdot 3 = 9$ | 1 | 2 | 1 |
| $((x \times x) + y)$ | $9 + (-2) = 7$ | 2 | 3 | 2 |
| $(x \times z)$ | $3 \cdot 5 = 15$ | 1 | 2 | 1 |
| $(y + (x \times z))$ | $-2 + 15 = 13$ | 2 | 3 | 2 |
| $u$ | $7 \cdot 13 = 91$ | 3 | 6 | 5 |

길이는 (3)에 의해 $4 \cdot 5 + 1 = 21$이다.
:::

:::exercise[3을 더하기와 두 배 하기로 얻는 수]
$X = \mathbb{Z}$, $B = \{1\}$이고 연산이 $o_1(\langle x \rangle) = x + 3$과 $o_2(\langle x \rangle) = 2x$ 둘이라 하자. 이것으로 재귀적으로 정의된 집합 $K$는 $3$의 배수가 아닌 자연수 전체의 집합임을 보여라.
:::

:::solution
**$K$의 원소는 모두 3의 배수가 아닌 자연수이다.** $P(x)$를 "$x \ge 1$이고, $x = 3q + 1$이거나 $x = 3q + 2$인 정수 $q$가 있다"로 두고 [[structural-induction|구조적 귀납법]]을 쓴다. [[division-theorem|나눗셈 정리]]의 유일성에 의해 그런 $x$는 $3$의 배수가 아니다.

- 기저 단계: $1 = 3 \cdot 0 + 1$이다.
- 재귀 단계, $o_1$: $x = 3q + r$($r$는 $1$이거나 $2$)이면 $x + 3 = 3(q + 1) + r$이고 $x + 3 \ge 1$이다.
- 재귀 단계, $o_2$: $x = 3q + 1$이면 $2x = 3(2q) + 2$이고, $x = 3q + 2$이면 $2x = 6q + 4 = 3(2q + 1) + 1$이다. $x \ge 1$이므로 $2x \ge 1$이다.

**3의 배수가 아닌 자연수는 모두 $K$의 원소이다.** $n$이 그런 수이면 나눗셈 정리에 의해 $n = 3q + 1$이거나 $n = 3q + 2$인 정수 $q$가 있고, $n \ge 1$이므로 $q \ge 0$이다($q \le -1$이면 $3q + 2 \le -1$이다). $1 \in K$이고 $2 = o_2(\langle 1 \rangle) \in K$이다. $K$는 $o_1$에 대해 닫혀 있으므로 $1$이나 $2$에 $3$을 $q$번 더한 $3q + 1$과 $3q + 2$는 모두 $K$의 원소이다($q$에 대한 [[mathematical-induction|수학적 귀납법]]).
:::

:::exercise[식의 값은 나오는 변수의 값만으로 정해진다]
$V$ 위의 괄호를 친 식을 생각한다. $\operatorname{val}_a$와 $L$은 [[functions-on-parenthesized-expressions|식 위의 재귀 함수]]의 것이다.

1. $s$가 식이고 $a$, $b$가 값 정하기라 하자. $s$에 나오는 모든 변수 $v$에서 $a(v) = b(v)$이면 $\operatorname{val}_a(s) = \operatorname{val}_b(s)$임을 보여라.
2. 1의 역은 거짓이다. 곧 $\operatorname{val}_a(s) = \operatorname{val}_b(s)$이지만 $s$에 나오는 어떤 변수에서 $a$와 $b$의 값이 다른 예를 들어라.
3. 모든 변수에서 값이 $1$인 값 정하기를 $e$라 하자. $s$에 $\times$가 나오지 않으면 $\operatorname{val}_e(s) = L(s)$임을 보여라. $\times$가 나오면 거짓일 수 있음도 보여라.
:::

:::solution
**1.** $a$와 $b$를 그대로 두고, $P(s)$를 "$s$에 나오는 모든 변수에서 $a$와 $b$의 값이 같으면 $\operatorname{val}_a(s) = \operatorname{val}_b(s)$이다"로 두어 [[structural-induction|구조적 귀납법]]을 쓴다.

- 기저 단계: 변수 $v$에는 $v$가 나온다. 가정이 성립하면 $\operatorname{val}_a(v) = a(v) = b(v) = \operatorname{val}_b(v)$이다.
- 재귀 단계: $P(s)$와 $P(t)$가 참이고, $(s \ast t)$에 나오는 모든 변수에서 $a$와 $b$의 값이 같다고 하자. $s$에 나오는 변수와 $t$에 나오는 변수는 모두 $(s \ast t)$에 나오므로([[string-of-symbols|기호열]]의 (6)) $\operatorname{val}_a(s) = \operatorname{val}_b(s)$이고 $\operatorname{val}_a(t) = \operatorname{val}_b(t)$이다. $\ast$가 $+$이면 두 값의 합이, $\times$이면 두 값의 곱이 같으므로 $\operatorname{val}_a((s \ast t)) = \operatorname{val}_b((s \ast t))$이다.

**2.** $s = (x \times y)$이고 $a(x) = 1$, $b(x) = 2$, $a(y) = b(y) = 0$이라 하자. 두 값은 모두 $0$이지만 $s$에 나오는 $x$에서 $a$와 $b$의 값이 다르다.

**3.** $P(s)$를 "$s$에 $\times$가 나오지 않으면 $\operatorname{val}_e(s) = L(s)$이다"로 둔다.

- 기저 단계: 변수 $v$에서 $\operatorname{val}_e(v) = 1 = L(v)$이다.
- 재귀 단계, $+$: $(s + t)$에 $\times$가 나오지 않으면 $s$와 $t$에도 나오지 않는다. 귀납 가정에 의해 $\operatorname{val}_e((s + t)) = L(s) + L(t)$이다. $(s + t)$에서 변수가 나오는 자리는 $s$의 것과 $t$의 것을 합친 것이므로 이것은 $L((s + t))$이다.
- 재귀 단계, $\times$: $(s \times t)$에는 $\times$가 나오므로 $P((s \times t))$는 가정이 거짓이어서 참이다.

$\times$가 나오는 $(x \times x)$에서는 $\operatorname{val}_e = 1 \cdot 1 = 1$이지만 $L = 2$이다.
:::

:::exercise[왼쪽과 오른쪽을 바꾼 식]
$\mathrm{Expr}_V$는 $V$ 위의 [[parenthesized-expression|괄호를 친 식]] 전체의 집합이다.

1. 모든 $v \in V$, 모든 연산 기호 $\ast$, 모든 식 $s$, $t$에서
   $$
   \begin{gathered}
   F(\langle v \rangle) = \langle v \rangle, \\
   F\bigl((s \ast t)\bigr) = (F(t) \ast F(s))
   \end{gathered}
   $$
   인 함수 $F : \mathrm{Expr}_V \to \mathrm{Expr}_V$가 정확히 하나 있음을 보여라.
2. 모든 식 $s$에서 $F(F(s)) = s$임을 보여라.
3. 모든 식 $s$와 값 정하기 $a$에서 $\operatorname{val}_a(F(s)) = \operatorname{val}_a(s)$이고 $d(F(s)) = d(s)$임을 보여라.
4. $F(s)$는 $s$의 기호를 거꾸로 늘어놓은 기호열인가?
:::

:::solution
**1.** [[functions-on-parenthesized-expressions|식 위의 재귀 함수]]의 (1)에서 $Y = \mathrm{Expr}_V$, $g(v) = \langle v \rangle$, $M_+(p, q) = (q + p)$, $M_\times(p, q) = (q \times p)$로 두면 된다. $p$, $q$가 식이면 $(q + p)$와 $(q \times p)$도 식이므로 $M_+$와 $M_\times$는 $Y \times Y$에서 $Y$로의 함수이다.

**2.** [[structural-induction|구조적 귀납법]]을 쓴다. 변수에서는 $F(F(\langle v \rangle)) = F(\langle v \rangle) = \langle v \rangle$이다. $F(F(s)) = s$이고 $F(F(t)) = t$이면
$$
\begin{aligned}
&F\bigl(F((s \ast t))\bigr) \\
&\quad = F\bigl((F(t) \ast F(s))\bigr) \\
&\quad = (F(F(s)) \ast F(F(t))) \\
&\quad = (s \ast t)
\end{aligned}
$$
이다.

**3.** 변수에서는 $F(\langle v \rangle) = \langle v \rangle$이므로 둘 다 성립한다. $s$와 $t$에서 성립한다고 하자. $\operatorname{val}_a((F(t) + F(s)))$는 $\operatorname{val}_a(t) + \operatorname{val}_a(s)$이고, 정수의 덧셈의 교환법칙에 의해 $\operatorname{val}_a((s + t))$와 같다. $\times$에서는 정수의 곱셈의 교환법칙에 의해 $\operatorname{val}_a(t) \cdot \operatorname{val}_a(s) = \operatorname{val}_a(s) \cdot \operatorname{val}_a(t)$이다. 깊이에서는 두 수의 최대가 순서와 상관없으므로
$$
\begin{aligned}
&d\bigl((F(t) \ast F(s))\bigr) \\
&\quad = 1 + \max\{d(t), d(s)\} \\
&\quad = d\bigl((s \ast t)\bigr)
\end{aligned}
$$
이다.

**4.** 아니다. $s$가 변수이면 길이가 $1$이라 두 기호열이 같지만, $s = (s_1 \ast s_2)$ 꼴이면 $s$는 $\texttt{)}$로 끝나므로 거꾸로 늘어놓은 기호열은 $\texttt{)}$로 시작한다. $F(s)$는 괄호를 친 식의 (1)에 의해 $\texttt{(}$로 시작하므로 둘은 다르다. 예를 들어 $F\bigl(((x + y) \times z)\bigr) = (z \times (y + x))$이다.
:::

:::exercise[변수 하나로 만든 식의 개수]
$V = \{x\}$라 하고, 연산 기호가 정확히 $n$번 나오는 식의 개수를 $c_n$이라 하자($n \ge 0$).

1. $c_0 = 1$이고 $n \ge 0$이면
   $$
   c_{n+1} = 2 \sum_{i=0}^{n} c_i\,c_{n-i}
   $$
   임을 보여라. 유일한 읽기가 어디에 쓰이는지 말하라.
2. $c_3$을 구하라.
3. 괄호를 쓰지 않고 $x$에서 시작해 $s \frown \langle + \rangle \frown t$와 $s \frown \langle \times \rangle \frown t$를 만드는 일을 되풀이하여 얻는 기호열 가운데 연산 기호가 세 번 나오는 것은 몇 개인가? 2와 비교하라.
:::

:::solution
**1.** 연산 기호가 나오지 않는 식은 [[parenthesized-expression|괄호를 친 식]]의 (1)에 의해 $x$ 하나이므로 $c_0 = 1$이다. 연산 기호가 정확히 $n$번 나오는 식 전체의 집합을 $\mathcal{E}_n$이라 하자. $(s \ast t)$에 나오는 연산 기호의 개수는 $s$의 것과 $t$의 것을 더하고 $1$을 더한 것이다.

$\mathcal{E}_{n+1}$의 식은 변수가 아니므로 $(s \ast t)$ 꼴이고, $s \in \mathcal{E}_i$, $t \in \mathcal{E}_{n-i}$인 $0 \le i \le n$이 있다. 거꾸로 연산 기호 $\ast$와 그런 $s$, $t$를 고르면 $(s \ast t) \in \mathcal{E}_{n+1}$이다. [[unique-readability-of-parenthesized-expressions|괄호를 친 식의 유일한 읽기]]의 (1)의 (ii)에 의해 세 쌍 $(\ast, s, t)$가 다르면 만들어지는 식도 다르다. 그래서 $\mathcal{E}_{n+1}$의 원소의 개수는 이런 세 쌍의 개수와 같다. 유일한 읽기가 없으면 같은 기호열을 두 번 셀 수 있다.

$i$를 정하면 세 쌍은 [[double-counting|두 가지로 세기]]의 (4)에 의해 $2\,c_i\,c_{n-i}$개이고, $i$는 $s$로 정해지므로 $i$마다의 개수를 더하면 된다([[counting-by-fibres|섬유로 나누어 세기]]의 (2)). 강한 귀납법으로 모든 $\mathcal{E}_n$이 유한집합이라는 것도 함께 나온다.

**2.** 차례로
$$
\begin{aligned}
c_1 &= 2 \cdot 1 = 2, \\
c_2 &= 2(1 \cdot 2 + 2 \cdot 1) = 8, \\
c_3 &= 2(1 \cdot 8 + 2 \cdot 2 + 8 \cdot 1) \\
&= 40
\end{aligned}
$$
이다.

**3.** 그런 기호열은 $x$와 연산 기호가 번갈아 놓인 $x \ast_1 x \ast_2 x \ast_3 x$ 꼴이고($x$에서는 참이고, 그런 꼴의 둘을 연산 기호로 이으면 다시 그런 꼴이다), 세 연산 기호를 마음대로 고른 것이 모두 나온다($x$ 뒤에 $\langle \ast_i \rangle$와 $x$를 하나씩 이으면 된다). 따라서 $2^3 = 8$개이다.

식 $40$개에서 괄호를 지우면 이 $8$개가 된다. 연산 기호 셋을 정해도 괄호를 치는 방법이 $40 / 8 = 5$가지씩 있어서, 괄호를 지운 기호열만으로는 어느 식이었는지 알 수 없다.
:::

:::exercise[괄호 한 쌍을 끼워 넣는 규칙]
$\Sigma = \{\texttt{(}, \texttt{)}\}$이고, $D$와 $h$는 [[parenthesis-strings-from-rules|괄호열을 만드는 두 규칙]]의 것이다. $u, v \in \Sigma^*$마다 전제가 $uv$이고 결론이 $u\texttt{()}v$인 규칙을 생각하고, 이 규칙 전체에 대한 $\{\varepsilon\}$의 [[closure-under-operations|닫힘]]을 $K$라 하자. 곧 $K$는 빈 기호열에서 시작해 아무 자리에나 $\texttt{()}$를 끼워 넣는 일을 되풀이하여 얻는 괄호열의 집합이다.

1. $K \subseteq D$임을 보여라.
2. $D \subseteq K$임을 보여라.
3. $K$의 원소에서 마지막에 쓴 규칙이 하나로 정해지지 않을 수 있음을 예로 보여라.
:::

:::solution
**1.** $\varepsilon \in D$이므로, [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (3)에 의해 $D$가 규칙에 대해 닫혀 있음을 보이면 된다. $uv \in D$라 하고 $w = u\texttt{()}v$라 하자. $h(w) = h(u) + 1 - 1 + h(v) = h(uv) = 0$이다. $w$의 앞부분은 다음 넷 가운데 하나이다.

- $u$의 앞부분 $p$: $uv$의 앞부분이므로 $h(p) \ge 0$이다.
- $u\texttt{(}$: $h(u) + 1 \ge 1$이다.
- $u\texttt{()}$: $h(u) \ge 0$이다.
- $v$의 앞부분 $v'$에 대한 $u\texttt{()}v'$: $h$의 값은 $h(uv')$이고, $uv'$은 $uv$의 앞부분이므로 $0$ 이상이다.

따라서 $w \in D$이다.

**2.** $D$의 원소 $w$의 길이에 대한 [[strong-induction|강한 귀납법]]을 쓴다. 길이가 $0$이면 $w = \varepsilon \in K$이다.

$w \in D$의 길이가 $1$ 이상이고, 길이가 더 짧은 $D$의 원소는 모두 $K$에 속한다고 하자. 첫 기호까지의 앞부분에서 $h \ge 0$이므로 첫 기호는 $\texttt{(}$이다. $h(w) = 0$이므로 $w$에는 $\texttt{)}$도 나온다. 처음으로 $\texttt{)}$가 나오는 자리를 $i$라 하면 $i \ge 2$이고, $i - 1$번째 기호는 $\texttt{(}$이다. 그래서 $w = u\texttt{()}v$로 쓸 수 있다. $u$는 처음 $i - 2$개의 기호이다.

$uv \in D$임을 보인다. $h(uv) = h(w) = 0$이다. $u$의 앞부분은 $w$의 앞부분이므로 $h$의 값이 $0$ 이상이고, $v$의 앞부분 $v'$에 대하여 $h(uv') = h(u\texttt{()}v') \ge 0$이다. $uv$의 앞부분은 이 두 가지뿐이다([[string-of-symbols|기호열]]의 (5)의 (iv)). $uv$는 $w$보다 길이가 $2$만큼 짧으므로 귀납 가정에 의해 $uv \in K$이고, 규칙을 한 번 쓰면 $w \in K$이다.

**3.** $w = \texttt{()(())}$를 보자. 앞의 $\texttt{()}$를 마지막에 끼워 넣었다고 보면 전제는 $\texttt{(())}$이고($u = \varepsilon$), 안쪽의 $\texttt{()}$를 마지막에 끼워 넣었다고 보면 전제는 $\texttt{()()}$이다($u = \texttt{()(}$, $v = \texttt{)}$). 두 전제는 다르고 1과 2에 의해 둘 다 $K$의 원소이다. 그래서 $K$의 성질을 증명할 때는 이 규칙을 써도 되지만, 함수를 이 규칙을 따라 정하려면 두 길에서 같은 값이 나오는지 따로 확인해야 한다.
:::
