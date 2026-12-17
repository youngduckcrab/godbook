---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "Examples of Primitive Recursive Functions 절의 연습문제(2 를 y 번 쌓은 지수의 탑이 원시 재귀임을 보이기), content/computability/recursive-functions/examples.tex:155–160 — 문제 '제곱을 거듭하는 재귀'와 같은 발상(앞 값에 거듭제곱을 한 번 더 하는 원시 재귀로 지수를 겹친다)"
  - ref: open-logic-project-text
    loc: "Primes 절의 연습문제(정수의 나눗셈을 유계 최소화로 정의하기), content/computability/recursive-functions/primes.tex:76–78 — 문제 '최대공약수를 유계 최소화로'와 같은 발상(산술 함수를 유계 최소화로 적는다. 출처는 몫)"
added: 2026-12-17
---

:::exercise[제곱을 거듭하는 재귀]
$\operatorname{mult}$을 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 곱셈의 함수라 하고
$$
\begin{aligned}
h &= \operatorname{Rec}(\operatorname{Proj}^1_1, g), \\
g &= \operatorname{Comp}_3(\operatorname{mult}, \operatorname{Proj}^3_3, \operatorname{Proj}^3_3)
\end{aligned}
$$
라 하자.

1. $h(2, 3)$, $h(3, 2)$, $h(0, 0)$을 구하고, 모든 $y$에서 $h(1, y) = 1$임을 보여라.
2. 모든 수 $x$, $y$에서 $h(x, y) = x^{2^y}$임을 보여라.
3. $q = \operatorname{Comp}_1(\operatorname{mult}, \operatorname{Proj}^1_1, \operatorname{Proj}^1_1)$이라 하면 $h = \operatorname{It}_q$임을 보여라.
:::

:::solution
$g$는 $\langle x, y, t \rangle$에서 값이 $\operatorname{mult}(t, t) = t \cdot t$인 $3$자리 함수이다. [[primitive-recursive-function|원시 재귀 함수]]의 (3)에 의해 $h$는 $2$자리 함수이고 모든 $x$, $y$에서
$$
\begin{aligned}
h(x, 0) &= x, \\
h(x, y + 1) &= h(x, y) \cdot h(x, y)
\end{aligned}
$$
이다. 같은 항목의 (4)에 의해 $h$는 원시 재귀 함수이다.

**1.** $h(2, 0) = 2$, $h(2, 1) = 4$, $h(2, 2) = 16$, $h(2, 3) = 256$이다. $h(3, 0) = 3$, $h(3, 1) = 9$, $h(3, 2) = 81$이다. $h(0, 0) = 0$이다. $h(1, 0) = 1$이고, $h(1, y) = 1$이면 $h(1, y + 1) = 1 \cdot 1 = 1$이므로 [[mathematical-induction|수학적 귀납법]]으로 모든 $y$에서 $h(1, y) = 1$이다.

**2.** $x$를 고정하고 $y$에 대한 귀납법으로 보인다. [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $2^0 = 1$이고 $x^1 = x$이므로 $x^{2^0} = x = h(x, 0)$이다. $h(x, y) = x^{2^y}$이라 하자. 거듭제곱의 정의에서 $2^{y+1} = 2^y \cdot 2$이므로 같은 항목의 (2)의 (ii)와 (1)에 의해
$$
\begin{aligned}
x^{2^{y+1}} &= x^{2^y \cdot 2} \\
&= \bigl(x^{2^y}\bigr)^2 \\
&= x^{2^y} \cdot x^{2^y} \\
&= h(x, y) \cdot h(x, y) \\
&= h(x, y + 1)
\end{aligned}
$$
이다. 1의 값과도 맞는다. 예를 들어 $2^{2^3} = 2^8 = 256$이고 $0^{2^0} = 0^1 = 0$이다.

**3.** $q$는 $x$에서 값이 $x \cdot x$인 $1$자리 원시 재귀 함수이다. [[primitive-recursive-function-examples|원시 재귀 함수의 예]]의 (4)에 의해 $\operatorname{It}_q = \operatorname{Rec}(\operatorname{Proj}^1_1, \operatorname{Comp}_3(q, \operatorname{Proj}^3_3))$이다. $\operatorname{Comp}_3(q, \operatorname{Proj}^3_3)$은 $\langle x, y, t \rangle$에서 값이 $q(t) = t \cdot t$인 $3$자리 함수이므로, [[primitive-recursive-function|원시 재귀 함수]]의 (1)에 의해 $g$와 같다. 따라서 $\operatorname{It}_q = \operatorname{Rec}(\operatorname{Proj}^1_1, g) = h$이다. 곧 $h(x, y)$는 $x$를 $y$번 거듭 제곱한 값이다.
:::

:::exercise[약수의 개수와 진약수의 합]
$D$를 $a \mid b$인 $\langle a, b \rangle$ 전체의 $2$자리 관계라 하고, $2$자리 함수 $f$, $g$를
$$
\begin{aligned}
f(x, z) &= \chi_D(z, x), \\
g(x, z) &= z \cdot \chi_D(z, x)
\end{aligned}
$$
로 정한다. $1$자리 함수 $\operatorname{nd}$, $\operatorname{sp}$를 $\operatorname{nd}(x) = \operatorname{Sum}_f(x, x + 1)$, $\operatorname{sp}(x) = \operatorname{Sum}_g(x, x)$로 정한다.

1. $\operatorname{nd}(0)$, $\operatorname{nd}(1)$, $\operatorname{nd}(12)$와 $\operatorname{sp}(0)$, $\operatorname{sp}(6)$, $\operatorname{sp}(12)$, $\operatorname{sp}(28)$을 구하라.
2. $\operatorname{nd}$와 $\operatorname{sp}$가 원시 재귀 함수이고, $x \ge 1$이고 $\operatorname{sp}(x) = x$인 $\langle x \rangle$ 전체의 $1$자리 관계 $P$가 원시 재귀 관계임을 보여라.
3. $6$, $28$은 $P$에 들고 $12$는 들지 않음을 보여라. $P$의 정의에서 "$x \ge 1$"을 빼면 어떤 수가 더 들어오는가?
:::

:::solution
**1.** [[bounded-sum-and-product|유계 합과 유계 곱]]의 정의의 재귀식을 풀면 $\operatorname{Sum}_f(x, y) = f(x, 0) + \cdots + f(x, y - 1)$이다($y = 0$이면 $0$). [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (1)에 의해 모든 $x$에서 $x \mid 0$이고, $y \ge 1$이면 $0 \nmid y$이다.

- $\operatorname{nd}(0) = f(0, 0) = \chi_D(0, 0) = 1$이다($0 \mid 0$).
- $\operatorname{nd}(1) = f(1, 0) + f(1, 1) = 0 + 1 = 1$이다.
- $\operatorname{nd}(12) = f(12, 0) + \cdots + f(12, 12)$에서 $z = 0, 1, \dots, 12$ 가운데 $z \mid 12$인 것은 $1, 2, 3, 4, 6, 12$뿐이므로 $\operatorname{nd}(12) = 6$이다.
- $\operatorname{sp}(0) = \operatorname{Sum}_g(0, 0) = 0$이다.
- $\operatorname{sp}(x)$는 $z < x$이고 $z \mid x$인 $z$를 모두 더한 것이다($z = 0$의 항은 $0 \cdot \chi_D(0, x) = 0$). 그래서
  $$
  \begin{aligned}
  \operatorname{sp}(6) &= 1 + 2 + 3 = 6, \\
  \operatorname{sp}(12) &= 1 + 2 + 3 + 4 + 6 \\
  &= 16, \\
  \operatorname{sp}(28) &= 1 + 2 + 4 + 7 + 14 \\
  &= 28
  \end{aligned}
  $$
  이다.

**2.** 나누어떨어짐의 (1)에 의해 $D$는 원시 재귀 관계이므로 $\chi_D$는 원시 재귀 함수이다. $f = \operatorname{Comp}_2(\chi_D, \operatorname{Proj}^2_2, \operatorname{Proj}^2_1)$이고 $g = \operatorname{Comp}_2(\operatorname{mult}, \operatorname{Proj}^2_2, f)$이므로 [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 둘 다 원시 재귀 함수이고, 유계 합의 (1)에 의해 $\operatorname{Sum}_f$와 $\operatorname{Sum}_g$도 그렇다. $\operatorname{nd} = \operatorname{Comp}_1(\operatorname{Sum}_f, \operatorname{Proj}^1_1, \operatorname{Succ})$이고 $\operatorname{sp} = \operatorname{Comp}_1(\operatorname{Sum}_g, \operatorname{Proj}^1_1, \operatorname{Proj}^1_1)$이므로 둘 다 원시 재귀 함수이다.

[[primitive-recursive-relation|원시 재귀 관계]]의 (1)의 $\le$ 관계에 $\operatorname{Const}^1_1$과 $\operatorname{Proj}^1_1$을 대입하면 같은 항목의 (3)에 의해 $1 \le x$인 $\langle x \rangle$ 전체는 원시 재귀 관계이다. 같은 관계에 $\operatorname{sp}$와 $\operatorname{Proj}^1_1$을 대입하면 $\operatorname{sp}(x) = x$인 $\langle x \rangle$ 전체도 원시 재귀 관계이다. $P$는 이 둘의 교집합이므로 (2)에 의해 원시 재귀 관계이다.

**3.** 1에 의해 $\operatorname{sp}(6) = 6$, $\operatorname{sp}(28) = 28$이므로 $6, 28 \in P$이고, $\operatorname{sp}(12) = 16 \ne 12$이므로 $12 \notin P$이다. "$x \ge 1$"을 빼면 $\operatorname{sp}(0) = 0$이므로 $0$이 더 들어온다. $x \ge 1$인 수의 자격은 바뀌지 않으므로 더 들어오는 수는 $0$뿐이다.
:::

:::exercise[최대공약수를 유계 최소화로]
$2$자리 함수 $\operatorname{gd}$를
$$
\begin{aligned}
&\operatorname{gd}(x, y) = (x + y) \mathbin{\dot{-}} m(x, y), \\
&m(x, y) = \mu z \le x + y\, [Q(x, y, z)]
\end{aligned}
$$
로 정한다. 여기서 $Q$는 $w = (x + y) \mathbin{\dot{-}} z$로 둘 때 $w \mid x$이고 $w \mid y$인 $\langle x, y, z \rangle$ 전체의 $3$자리 관계이다.

1. $\operatorname{gd}$가 원시 재귀 함수임을 보여라.
2. $x$, $y$가 둘 다 $0$은 아니면 $\operatorname{gd}(x, y) = \gcd(x, y)$이고, $\operatorname{gd}(0, 0) = 0$임을 보여라.
:::

:::solution
**1.** [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (1)에 의해 $a \mid b$인 $\langle a, b \rangle$ 전체는 원시 재귀 관계이다. 여기에 $3$자리 원시 재귀 함수 $(x + y) \mathbin{\dot{-}} z$와 $x$를 대입한 것과, $(x + y) \mathbin{\dot{-}} z$와 $y$를 대입한 것은 [[primitive-recursive-relation|원시 재귀 관계]]의 (3)에 의해 원시 재귀 관계이고, $Q$는 그 교집합이므로 (2)에 의해 원시 재귀 관계이다. [[bounded-minimization|유계 최소화]]의 (4)를 함수 상한 $b(x, y) = x + y$로 쓰면 $m$은 원시 재귀 함수이고, $\operatorname{gd}$는 잘린 뺄셈과의 합성이므로 원시 재귀 함수이다.

**2.** $s = x + y$로 둔다.

*$x = y = 0$일 때.* $s = 0$이고 $z = 0$에서 $w = 0$이며, 나누어떨어짐의 (1)에 의해 $0 \mid 0$이므로 $Q(0, 0, 0)$이다. 유계 최소화의 (1)에 의해 $m(0, 0) = 0$이고 $\operatorname{gd}(0, 0) = 0 \mathbin{\dot{-}} 0 = 0$이다.

*$x$, $y$가 둘 다 $0$은 아닐 때.* $d = \gcd(x, y)$로 두면 [[greatest-common-divisor|최대공약수]]의 정의와 (i)에 의해 $d \ge 1$이고 $d \mid x$, $d \mid y$이다. 먼저 $d \le s$이다. $x \ge 1$이라 하자($y \ge 1$이면 같다). $x = dc$인 정수 $c$가 있고, $d \ge 1$, $x \ge 1$이므로 $c \ge 1$이다($c \le 0$이면 $dc \le 0$). 따라서 $d \le dc = x \le s$이다.

$z_0 = s - d$로 두면 $0 \le z_0 \le s$이고 $s \mathbin{\dot{-}} z_0 = d$이므로 $Q(x, y, z_0)$이다. 한편 $z < z_0$이면 $w = s - z > d$이다. 이때 $Q(x, y, z)$이면 $w$는 $x$와 $y$의 공약수인데, 최대공약수의 정의의 2에 의해 $w \le d$여야 하므로 모순이다. 따라서 $z < z_0$인 어떤 $z$에서도 $Q(x, y, z)$가 아니다.

$m = m(x, y)$라 하자. 유계 최소화의 (1)을 상한 $s + 1$로 읽으면, $z_0 < s + 1$이고 $Q(x, y, z_0)$이므로 $m \le z_0 < s + 1$이고 $Q(x, y, m)$이다. 위에서 $z < z_0$이면 $Q(x, y, z)$가 아니므로 $m = z_0$이다. 따라서 $\operatorname{gd}(x, y) = s \mathbin{\dot{-}} z_0 = d$이다.

예를 들어 $x = 12$, $y = 18$이면 $s = 30$이고 $z_0 = 24$, $\operatorname{gd}(12, 18) = 6$이다. $x = 7$, $y = 0$이면 $z = 0$에서 $w = 7$이 $7$과 $0$을 나누므로 $\operatorname{gd}(7, 0) = 7$이다.
:::

:::exercise[콜라츠 한 걸음의 거듭 적용]
$1$자리 함수 $\operatorname{col}$을, $\operatorname{rem}(2, x) = 0$이면 $\operatorname{col}(x) = \operatorname{quo}(2, x)$, 아니면 $\operatorname{col}(x) = 3x + 1$로 정한다.

1. $\operatorname{col}$과 $\operatorname{It}_{\operatorname{col}}$이 원시 재귀 함수임을 보여라.
2. $y = 0, 1, \dots, 8$에서 $\operatorname{It}_{\operatorname{col}}(6, y)$를 구하라. 또 모든 $y$에서 $\operatorname{It}_{\operatorname{col}}(0, y) = 0$임을 보여라.
3. $z \le b$인 어떤 $z$에서 $\operatorname{It}_{\operatorname{col}}(x, z) = 1$인 $\langle x, b \rangle$ 전체의 $2$자리 관계 $C$가 원시 재귀 관계임을 보이고, $\langle 6, 8 \rangle \in C$, $\langle 6, 7 \rangle \notin C$이며 모든 $b$에서 $\langle 0, b \rangle \notin C$임을 보여라.
:::

:::solution
**1.** [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (2)에 의해 $\operatorname{quo}$와 $\operatorname{rem}$은 원시 재귀 함수이다. [[primitive-recursive-relation|원시 재귀 관계]]의 (1)의 같음 관계에 $\operatorname{rem}(2, x) = \operatorname{Comp}_1(\operatorname{rem}, \operatorname{Const}^1_2, \operatorname{Proj}^1_1)(x)$와 $\operatorname{Const}^1_0$을 대입하면 같은 항목의 (3)에 의해 $\operatorname{rem}(2, x) = 0$인 $\langle x \rangle$ 전체 $R_1$은 원시 재귀 관계이다. $g_1(x) = \operatorname{quo}(2, x)$와 $g_0(x) = 3x + 1$은 원시 재귀 함수의 합성이므로 원시 재귀 함수이다. $\operatorname{col}$은 $R_1$ 위에서 $g_1$이고 그 밖에서 $g_0$이므로 (5)를 $m = 1$로 쓰면 원시 재귀 함수이다. [[primitive-recursive-function-examples|원시 재귀 함수의 예]]의 (4)에 의해 $\operatorname{It}_{\operatorname{col}}$도 원시 재귀 함수이다.

**2.** 나누어떨어짐의 (2)의 (i), (iii)에 의해 $x$가 짝수이면 $\operatorname{rem}(2, x) = 0$이고 $x = 2 \operatorname{quo}(2, x)$이므로 $\operatorname{col}(x) = x/2$이다. $x$가 홀수이면 $\operatorname{col}(x) = 3x + 1$이다. $\operatorname{It}_{\operatorname{col}}(x, y + 1) = \operatorname{col}(\operatorname{It}_{\operatorname{col}}(x, y))$로 차례로 계산하면 $y = 0, 1, \dots, 8$에서
$$
6,\ 3,\ 10,\ 5,\ 16,\ 8,\ 4,\ 2,\ 1
$$
이다. $x = 0$이면 $0 = 0 \cdot 2 + 0$이므로 $\operatorname{rem}(2, 0) = 0$, $\operatorname{quo}(2, 0) = 0$이고 $\operatorname{col}(0) = 0$이다. $\operatorname{It}_{\operatorname{col}}(0, 0) = 0$이고, $\operatorname{It}_{\operatorname{col}}(0, y) = 0$이면 $\operatorname{It}_{\operatorname{col}}(0, y + 1) = \operatorname{col}(0) = 0$이므로 [[mathematical-induction|수학적 귀납법]]으로 모든 $y$에서 $0$이다.

**3.** 같음 관계에 $\operatorname{It}_{\operatorname{col}}$과 $\operatorname{Const}^2_1$을 대입하면 원시 재귀 관계의 (3)에 의해 $\operatorname{It}_{\operatorname{col}}(x, z) = 1$인 $\langle x, z \rangle$ 전체는 원시 재귀 관계이고, $C$는 그것의 $\exists z \le b$이므로 (4)의 (iii)에 의해 원시 재귀 관계이다. 2의 값에서 $\operatorname{It}_{\operatorname{col}}(6, 8) = 1$이므로 $\langle 6, 8 \rangle \in C$이고, $z \le 7$에서의 값 $6, 3, 10, 5, 16, 8, 4, 2$는 모두 $1$이 아니므로 $\langle 6, 7 \rangle \notin C$이다. 2에 의해 $\operatorname{It}_{\operatorname{col}}(0, z) = 0 \ne 1$이므로 모든 $b$에서 $\langle 0, b \rangle \notin C$이다.
:::

:::exercise[재귀 규칙 없이 만든 함수]
[[primitive-recursive-function|원시 재귀 함수]]의 합성 규칙 전체의 집합을 $R_{\mathrm{C}}$로 쓰고, $\mathcal{K} = \operatorname{Clo}_{R_{\mathrm{C}}}(B_{\mathrm{PR}})$라 하자. 곧 $\mathcal{K}$는 기본 함수에서 합성만으로 닫은 가장 작은 집합이다.

1. $\mathcal{K} \subseteq \operatorname{PR}$임을 보여라.
2. $f \in \mathcal{K}$가 $k$자리 함수이면 수 $c$가 있어, 모든 수 $M$과, 나오는 수가 모두 $M$ 이하인 길이 $k$인 모든 $\vec{x}$에서 $f(\vec{x}) \le M + c$임을 보여라.
3. 덧셈의 함수 $\operatorname{add}$는 원시 재귀 함수이지만 $\mathcal{K}$에 들지 않음을 보여라.
:::

:::solution
**1.** $R_{\mathrm{C}} \subseteq R_{\mathrm{PR}}$이므로 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (6)에 의해 $\mathcal{K} \subseteq \operatorname{Clo}_{R_{\mathrm{PR}}}(B_{\mathrm{PR}}) = \operatorname{PR}$이다.

**2.** $f \in \operatorname{Fun}$의 자리 수는 [[primitive-recursive-function|원시 재귀 함수]]의 (1)에 의해 하나로 정해진다. $f$의 자리 수를 $k$라 할 때 2의 성질을 갖는 수 $c$가 있는 $f \in \operatorname{Fun}$ 전체를 $T$라 하고, 규칙에 대해 닫힌 가장 작은 부분집합의 (4)로 $\mathcal{K} \subseteq T$를 보인다.

(a) $\operatorname{Zero}(\varepsilon) = 0 \le M + 0$이다. $x \le M$이면 $\operatorname{Succ}(x) = x + 1 \le M + 1$이다. $\vec{x}$에 나오는 수가 모두 $M$ 이하이면 $\operatorname{Proj}^k_i(\vec{x}) = x_i \le M + 0$이다. 따라서 $B_{\mathrm{PR}} \subseteq T$이다.

(b) $R_{\mathrm{C}}$의 규칙은 $k$자리 $f$와 $n$자리 $g_1, \dots, g_k$에 대하여 전제가 $\langle f, g_1, \dots, g_k \rangle$이고 결론이 $\operatorname{Comp}_n(f, g_1, \dots, g_k)$인 규칙이다. $f, g_1, \dots, g_k \in \mathcal{K} \cap T$이고 그 수를 차례로 $c_f, c_1, \dots, c_k$라 하자. $C = c_1 + \cdots + c_k$로 두면($k = 0$이면 $C = 0$) 모든 $i$에서 $c_i \le C$이다. 길이 $n$인 $\vec{x}$에 나오는 수가 모두 $M$ 이하이면 $g_i(\vec{x}) \le M + c_i \le M + C$이므로 $\langle g_1(\vec{x}), \dots, g_k(\vec{x}) \rangle$에 나오는 수는 모두 $M + C$ 이하이고,
$$
\begin{aligned}
&\operatorname{Comp}_n(f, g_1, \dots, g_k)(\vec{x}) \\
&\quad = f(g_1(\vec{x}), \dots, g_k(\vec{x})) \\
&\quad \le (M + C) + c_f
\end{aligned}
$$
이다. 따라서 합성은 수 $C + c_f$로 $T$에 든다.

(a), (b)와 귀납 원리에 의해 $\mathcal{K} \subseteq T$이다.

**3.** [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (2)에 의해 $\operatorname{add}$는 원시 재귀 함수이다. $\operatorname{add} \in \mathcal{K}$라 하면 2의 수 $c$가 있다. $M = c + 1$, $\vec{x} = \langle M, M \rangle$으로 두면 $\operatorname{add}(M, M) = 2c + 2 \le M + c = 2c + 1$이어야 하므로 모순이다. 따라서 원시 재귀 함수의 정의에서 재귀 규칙을 빼면 덧셈조차 얻지 못한다.
:::
