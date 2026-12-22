---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[논리식의 모양과 정의하는 집합 견주기]
다음 세 $L_A$-논리식을 보자. $\underline{n}$은 숫자항이다.
$$
\begin{aligned}
A_1 &= \forall x_2 \exists x_3\, (x_2 \mathbin{\dot{+}} x_3) \doteq x_1, \\
A_2 &= \exists x_2 \forall x_3\, \bigl((x_2 \mathbin{\dot{\times}} x_3) \doteq x_3 \\
&\qquad \land x_1 \doteq (x_2 \mathbin{\dot{+}} x_2)\bigr), \\
A_3 &= \forall x_2 \exists x_3\, \bigl(x_2 \doteq (x_1 \mathbin{\dot{\times}} x_3) \\
&\qquad \lor x_3 \mathrel{\dot{<}} x_1\bigr)
\end{aligned}
$$

1. 각각 Σ₂ 논리식인가, Π₂ 논리식인가?
2. 각 논리식이 $\mathfrak{N}$에서 정의하는 수의 집합을 구하라.
3. 세 집합은 모두 결정가능 집합이다. 각각을 정의하는 Δ₀ 논리식을 하나씩 적어라.
4. $\neg A_2$는 Σ₂ 논리식도 Π₂ 논리식도 아니다. $\neg A_2$와 같은 집합을 정의하는 Π₂ 논리식을 적어라.
:::

:::solution
1. 양화사를 떼고 남는 부분은 원자 논리식을 $\land$, $\lor$로 이은 것이므로 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 (6)에 의해 Δ₀ 논리식이다. 그 앞에 $\exists x_3$을 붙이면 Σ₁, $\forall x_3$을 붙이면 Π₁ 논리식이다. 따라서 $A_1$과 $A_3$은 Π₂ 논리식이고 $A_2$는 Σ₂ 논리식이다. [[sigma-n-formulas|Σₙ 논리식과 Πₙ 논리식]]의 (1)에 의해 Σ₂ 논리식의 첫째 기호는 $\exists$, Π₂ 논리식의 첫째 기호는 $\forall$이므로 거꾸로는 아니다.

2. Σₙ 논리식과 Πₙ 논리식의 (4)와 (5)에 의해, 열 $\langle x_1 \rangle$에서 $x_1$의 값을 $n$으로 두고 양화사를 수에 관한 "모든", "어떤"으로 읽으면 된다.
   - $A_1$: 모든 $m$마다 $m + c = n$인 수 $c$가 있다는 조건이다. $m = n + 1$이면 그런 $c$가 없다. 정의하는 집합은 $\emptyset$이다.
   - $A_2$: 어떤 $p$가 있어 모든 $c$에서 $pc = c$이고 $n = 2p$라는 조건이다. $c = 1$에서 $p = 1$이고, $p = 1$은 모든 $c$에서 $pc = c$를 만족한다. 그래서 $n = 2$이고 집합은 $\{2\}$이다.
   - $A_3$: 모든 $m$마다 $m = nc$이거나 $c < n$인 수 $c$가 있다는 조건이다. $n \ge 1$이면 $m$이 무엇이든 $c = 0$이 $c < n$을 만족한다. $n = 0$이면 $c < 0$인 $c$는 없고 $nc = 0$이므로 $m = 1$에서 실패한다. 집합은 $\{n : n \ge 1\}$이다.

3. $\bot$, $x_1 \doteq \underline{2}$, $\dot{0} \mathrel{\dot{<}} x_1$이 차례로 $\emptyset$, $\{2\}$, $\{n : n \ge 1\}$을 정의한다. 원자 논리식이므로 Δ₀ 논리식이다. 관계가 산술 위계의 어디에 드는지는 관계의 성질이고, Σₙ이나 Πₙ은 그 관계를 적은 기호열의 모양이다. 둘째 단의 모양으로 적었다고 해서 관계가 둘째 단에서야 나타나는 것은 아니다.

4. $\neg A_2$의 첫째 기호는 $\neg$이므로 Σₙ 논리식과 Πₙ 논리식의 (1)에 의해 어느 쪽도 아니다. 부정을 안으로 옮긴
   $$
   \begin{aligned}
   \forall x_2 \exists x_3\, \neg \bigl(&(x_2 \mathbin{\dot{\times}} x_3) \doteq x_3 \\
   &\land x_1 \doteq (x_2 \mathbin{\dot{+}} x_2)\bigr)
   \end{aligned}
   $$
   는 Π₂ 논리식이다. 값이 $n$일 때 이것은 "모든 $p$마다, $pc = c$이고 $n = 2p$라는 조건이 깨지는 $c$가 있다"이고, 곧 "모든 $c$에서 그 조건이 성립하는 $p$는 없다"이다. 그래서 $\neg A_2$와 같은 집합 $\{n : n \ne 2\}$를 정의한다.
:::

:::exercise[상한을 키우면 거짓이 되는 논리식 고치기]
$n$에서의 값이 $2n$인 $1$자리 함수를 $f$라 하고, 서로 다른 변수 $w$, $u$, $b$를 잡는다. [[bounded-graph-formulas|재귀 함수의 그래프를 정하는 Δ₀ 논리식]]의 조건 (a), (b)를 떠올린다.

1. 다음 세 Δ₀ 논리식 가운데 열 $\langle w, u, b \rangle$에서의 $f$의 유계 그래프 논리식인 것은 어느 것인가? 아닌 것은 어느 조건이 깨지는가?
   $$
   \begin{aligned}
   \theta_1 &= u \doteq (w \mathbin{\dot{+}} w), \\
   \theta_2 &= \bigl(b \doteq u \land u \doteq (w \mathbin{\dot{+}} w)\bigr), \\
   \theta_3 &= \bigl(u \doteq (w \mathbin{\dot{+}} w) \lor b \mathrel{\dot{<}} w\bigr)
   \end{aligned}
   $$
2. $k \ge 0$이고 $g$가 $k$자리 함수, $w_1, \dots, w_k, u, z, b$가 서로 다른 변수라 하자. Δ₀ 논리식 $\theta$의 자유변수가 모두 $w_1, \dots, w_k, u, z$ 가운데 있고, 열 $\langle w_1, \dots, w_k, u, z \rangle$에서 $g$에 대한 조건 (a)를 만족한다고 하자. $(\exists z \mathrel{\dot{<}} \dot{s}\, b)\, \theta$가 열 $\langle w_1, \dots, w_k, u, b \rangle$에서의 $g$의 유계 그래프 논리식임을 보여라.
3. 2의 방법으로 $\theta_2$를 고친 논리식은 $w$, $u$, $b$의 값이 $n$, $m$, $c$일 때 정확히 언제 참인가?
:::

:::solution
$w$, $u$, $b$의 값을 $n$, $m$, $c$로 쓴다. 참은 [[sigma-n-formulas|Σₙ 논리식과 Πₙ 논리식]]의 (4)로 읽는다.

1. 하나씩 본다.
   - $\theta_1$은 $c$와 상관없이 $m = 2n$일 때 참이다. (a)와 (b)가 모두 성립하므로 유계 그래프 논리식이다. 자유변수가 열의 변수 가운데 있기만 하면 되고, $b$가 나오지 않아도 된다.
   - $\theta_2$는 $c = m = 2n$일 때만 참이다. $m = 2n$이면 $c = m$이 증인이므로 (a)는 성립한다. $n = m = 0$이면 $c = 0$에서 참이고 $c' = 1$에서 거짓이므로 (b)가 깨진다.
   - $\theta_3$은 $m = 2n$이거나 $c < n$일 때 참이다. $n = 1$, $m = 0$이면 $c = 0$에서 참이지만 $f(1) = 2 \ne 0$이므로 (a)가 깨진다. (b)도 깨진다. 같은 $n = 1$, $m = 0$에서 $c' = 1$이면 거짓이다.

   그래서 $\theta_1$뿐이다.

2. $\theta' = (\exists z \mathrel{\dot{<}} \dot{s}\, b)\, \theta$로 두자. $z$는 항 $\dot{s}\, b$에 나오지 않으므로 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 (6)에 의해 $\theta'$은 Δ₀ 논리식이고, (5)(i)에 의해 자유변수는 모두 $w_1, \dots, w_k, u, b$ 가운데 있다. Σₙ 논리식과 Πₙ 논리식의 (4)(iii)에 의해, 값이 $\vec{n}$, $m$, $c$일 때 $\theta'$이 참인 것은 정확히 $d < c + 1$, 곧 $d \le c$이고 $\theta$가 $\vec{n}$, $m$, $d$에서 참인 수 $d$가 있을 때이다.
   - (a) $g(\vec{n}) = m$이면 $\theta$에 대한 (a)에 의해 $\theta$가 참인 $d$가 있고, $c = d$에서 $\theta'$이 참이다. 거꾸로 어떤 $c$에서 $\theta'$이 참이면 $\theta$가 참인 $d$가 있으므로 $g(\vec{n}) = m$이다.
   - (b) $c$에서 $\theta'$이 참이면 증인 $d \le c$가 있다. $c \le c'$이면 $d \le c'$이므로 같은 $d$가 $c'$에서도 증인이다.

3. 고친 논리식은 $d \le c$이고 $d = m = 2n$인 $d$가 있을 때 참이다. 곧 $m = 2n$이고 $m \le c$일 때 정확히 참이다.
:::

:::exercise[정의역의 포함 관계에서 한쪽을 고정하기]
$\operatorname{dmn}$은 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이다. 수 $a$마다 $U_a = \{e : \operatorname{dmn}(a) \subseteq \operatorname{dmn}(e)\}$로 두고, 수 $b$마다 $L_b = \{e : \operatorname{dmn}(e) \subseteq \operatorname{dmn}(b)\}$로 둔다.

1. $\operatorname{dmn}(a) = \emptyset$이면 $U_a$는 무엇인가? $\operatorname{dmn}(a)$가 공집합이 아닌 유한집합이면 $U_a$가 $\Sigma^0_1$-완전임을 보여라.
2. $\operatorname{dmn}(a)$가 무한집합이면 $U_a$가 $\Pi^0_2$-완전임을 보여라.
3. $\operatorname{dmn}(b)$가 결정가능 집합이고 $\operatorname{dmn}(b) \ne \mathbb{Z}_{\ge 0}$이면 $L_b$가 $\Pi^0_1$-완전임을 보여라.
4. $\{\operatorname{pair}(a, b) : \operatorname{dmn}(a) \subseteq \operatorname{dmn}(b)\}$가 $\Pi^0_2$-완전임을 보여라.
:::

:::solution
**준비.** $\mathrm{T}_1$은 [[kleene-t-predicate|클리니의 T 관계]]의 (1)에 의해 원시 재귀 관계이므로 재귀 관계이다([[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)). 정의역의 (1)에 의해 $x \in \operatorname{dmn}(e)$인 것은 정확히 $\mathrm{T}_1(e, x, s)$인 $s$가 있을 때이므로, $x \in \operatorname{dmn}(e)$인 $\langle e, x \rangle$ 전체는 $\Sigma^0_1$-관계이다.

$\mathrm{T}_1(x, x, y)$인 $\langle x, u, y \rangle$ 전체는 재귀 관계이다. 정의역의 (4)를 여기에 쓰면 원시 재귀 함수 $\tau$가 있어, 모든 $x$에서 $\operatorname{dmn}(\tau(x))$는 $\mathrm{T}_1(x, x, y)$인 $y$가 있는 $u$ 전체이다. 정의역의 (1)과 (3)에 의해
$$
\begin{aligned}
x \in \mathrm{K} &\text{이면 } \operatorname{dmn}(\tau(x)) = \mathbb{Z}_{\ge 0}, \\
x \notin \mathrm{K} &\text{이면 } \operatorname{dmn}(\tau(x)) = \emptyset
\end{aligned}
$$
이다. $\tau$는 재귀 함수이다.

1. $\operatorname{dmn}(a) = \emptyset$이면 모든 $e$가 조건을 만족하므로 $U_a = \mathbb{Z}_{\ge 0}$이다.

   $D = \operatorname{dmn}(a)$가 공집합이 아닌 유한집합이라 하자. [[index-sets-in-low-levels|정의역에 관한 물음의 산술 위계에서의 자리]]의 (1)에 의해 $D$의 원소가 모두 $c$ 이하인 수 $c$가 있다. $e \in U_a$인 것은 정확히 $x \le c$인 모든 $x$에서 "$x \notin D$이거나 $x \in \operatorname{dmn}(e)$"일 때이다. $D$는 [[many-one-reduction|다대일 환원]]의 (5)에 의해 결정가능 집합이므로, [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]의 (2)와 (4)에 의해 따옴표 안의 조건은 $\Sigma^0_1$-관계이고, (5)에 의해 $U_a$는 $\Sigma^0_1$-집합이다.

   $x \in \mathrm{K}$이면 $D \subseteq \operatorname{dmn}(\tau(x))$이고, $x \notin \mathrm{K}$이면 $D \ne \emptyset$이므로 $D \not\subseteq \emptyset$이다. 그래서 $\tau$가 $\mathrm{K}$를 $U_a$로 환원한다. [[complete-sets-in-the-arithmetical-hierarchy|산술 위계의 단마다 있는 완전 집합]]의 (5)에 의해 $\mathrm{K}$는 $\Sigma^0_1$-완전이므로, 그 항목의 (4)에 의해 $U_a$도 $\Sigma^0_1$-완전이다.

2. 정의역에 관한 물음의 산술 위계에서의 자리의 (6)에 의해 $\{\operatorname{pair}(a, b) : \operatorname{dmn}(a) \subseteq \operatorname{dmn}(b)\}$는 $\Pi^0_2$-집합이다. $e$에서 값이 $\operatorname{pair}(a, e)$인 함수는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (4)에 의해 원시 재귀이고 $U_a$를 이 집합으로 환원하므로, 산술 위계가 닫혀 있는 연산의 (1)에 의해 $U_a$는 $\Pi^0_2$-집합이다.

   $V = \{e : \operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}\}$은 [[totality-is-pi2-complete|전역성은 Π⁰₂-완전이고 유한성은 Σ⁰₂-완전이다]]의 (2)에 의해 $\Pi^0_2$-완전이다. 그 항목의 (1)을 $V$에 써서 얻는 원시 재귀 함수를 $\sigma$라 하자. $x \in V$이면 $\operatorname{dmn}(\sigma(x)) = \mathbb{Z}_{\ge 0}$이므로 $\sigma(x) \in U_a$이다. $x \notin V$이면 $\operatorname{dmn}(\sigma(x))$는 유한집합이다. 유한집합의 부분집합은 유한집합이므로([[subset-of-finite-set|유한집합의 부분집합]]의 1) 무한집합 $\operatorname{dmn}(a)$는 그 부분집합이 아니고, $\sigma(x) \notin U_a$이다. 그래서 $V \le_{\mathrm{m}} U_a$이고, 산술 위계의 단마다 있는 완전 집합의 (4)에 의해 $U_a$는 $\Pi^0_2$-완전이다.

3. $e \in L_b$인 것은 정확히 모든 $x$와 $s$에서 "$\mathrm{T}_1(e, x, s)$가 아니거나 $x \in \operatorname{dmn}(b)$"일 때이다. $\operatorname{dmn}(b)$가 결정가능 집합이므로 따옴표 안의 조건은 재귀 관계이고(재귀 관계와 결정가능 집합의 (2)와 (3)), 앞에 "모든 $s$"를 붙이면 $\Pi^0_1$-관계, 산술 위계가 닫혀 있는 연산의 (3)으로 "모든 $x$"를 더 붙여도 $\Pi^0_1$이다. 그래서 $L_b$는 $\Pi^0_1$-집합이다.

   $x \notin \mathrm{K}$이면 $\operatorname{dmn}(\tau(x)) = \emptyset$이므로 $\tau(x) \in L_b$이다. $x \in \mathrm{K}$이면 $\operatorname{dmn}(\tau(x)) = \mathbb{Z}_{\ge 0}$이고 $\operatorname{dmn}(b) \ne \mathbb{Z}_{\ge 0}$이므로 $\tau(x) \notin L_b$이다. $\tau$는 $\mathbb{Z}_{\ge 0} - \mathrm{K}$를 $L_b$로 환원한다. $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 산술 위계의 단마다 있는 완전 집합의 (5)에 의해 $\Pi^0_1$-완전이므로, (4)에 의해 $L_b$도 $\Pi^0_1$-완전이다. $\operatorname{dmn}(b)$가 결정가능하다는 가정은 $L_b$가 $\Pi^0_1$-집합임을 보일 때에만 썼다.

4. $\Pi^0_2$-집합이라는 것은 2에서 말했다. $\mathbb{Z}_{\ge 0}$은 결정가능 집합이고 [[computably-enumerable-set|계산 가능 열거 집합]]의 (1)에 의해 계산 가능 열거 집합이므로, 정의역의 (2)에 의해 $\operatorname{dmn}(a) = \mathbb{Z}_{\ge 0}$인 $a$가 있고 이것은 무한집합이다. 이 $a$에서 $e$를 $\operatorname{pair}(a, e)$로 보내는 함수가 $\Pi^0_2$-완전인 $U_a$를 주어진 집합으로 환원하므로, 산술 위계의 단마다 있는 완전 집합의 (4)에 의해 주어진 집합도 $\Pi^0_2$-완전이다.
:::

:::exercise[유계 양화사 안에 갇힌 존재 양화사 꺼내기]
$B$가 $\operatorname{FV}(B) \subseteq \{x_1, x_2, x_3\}$인 Δ₀ 논리식이라 하고
$$
\begin{aligned}
A &= (\forall x_2 \mathrel{\dot{<}} x_1)\, \exists x_3 B, \\
A' &= \exists x_4 (\forall x_2 \mathrel{\dot{<}} x_1)(\exists x_3 \mathrel{\dot{<}} x_4)\, B
\end{aligned}
$$
로 둔다.

1. $A'$은 Σ₁ 논리식이고 $A$는 Σ₁ 논리식이 아님을 보여라.
2. $A$와 $A'$이 $\mathfrak{N}$에서 같은 집합을 정의함을 보여라.
3. $(\exists x_2 \mathrel{\dot{<}} x_1)\, \forall x_3 B$와 같은 집합을 정의하는 Π₁ 논리식을 적어라.
4. 두 논리식에서 $(\forall x_2 \mathrel{\dot{<}} x_1)$을 모두 $\forall x_2$로 바꾸면 2가 성립하지 않게 되는 $B$를 찾아라.
:::

:::solution
참은 [[sigma-n-formulas|Σₙ 논리식과 Πₙ 논리식]]의 (4)와 (5)로 읽는다. $B(n, k, p)$로 $x_1$, $x_2$, $x_3$의 값이 $n$, $k$, $p$일 때 $B$가 참이라는 것을 나타낸다.

1. 변수 $x_3$은 항 $x_4$에, $x_2$는 항 $x_1$에 나오지 않으므로 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 (6)을 두 번 써서 $(\forall x_2 \mathrel{\dot{<}} x_1)(\exists x_3 \mathrel{\dot{<}} x_4)\, B$는 Δ₀ 논리식이다. 그 앞에 $\exists x_4$를 붙인 $A'$은 Σ₁ 논리식이다. $A$의 첫째 기호는 $\forall$이므로 Σₙ 논리식과 Πₙ 논리식의 (1)에 의해 Σ₁ 논리식이 아니다.

2. $x_1$의 값을 $n$이라 하자. $A$가 참인 것은 "$k < n$인 모든 $k$마다 $B(n, k, p)$인 $p$가 있다"이고, $A'$이 참인 것은 "어떤 $c$가 있어, $k < n$인 모든 $k$마다 $B(n, k, p)$이고 $p < c$인 $p$가 있다"이다. 뒤의 것에서 앞의 것이 바로 나온다.

   앞의 것이 성립한다고 하자. $j \le n$인 모든 수 $j$에서 "어떤 $c$가 있어, $k < j$인 모든 $k$마다 $B(n, k, p)$이고 $p < c$인 $p$가 있다"를 $j$에 대한 귀납으로 보인다. $j = 0$이면 $k < 0$인 수가 없으므로 $c = 0$이면 된다. $j < n$이고 $j$에서 $c$가 조건을 만족한다고 하자. $B(n, j, q)$인 $q$가 있다. $c' = c + q + 1$로 두면, $k < j$에서는 앞의 $p$가 $p < c \le c'$을 만족하고 $k = j$에서는 $q < c'$이다. 그래서 $j + 1$에서도 성립한다. $j = n$이 뒤의 것이다. $n = 0$이면 둘 다 참이다.

3. 구하는 논리식은
   $$
   \forall x_4 (\exists x_2 \mathrel{\dot{<}} x_1)(\forall x_3 \mathrel{\dot{<}} x_4)\, B
   $$
   이다. 1과 같은 까닭으로 Π₁ 논리식이다. 값이 $n$일 때 이것이 거짓인 것은 어떤 $c$가 있어, $k < n$인 모든 $k$마다 $p < c$이고 $B(n, k, p)$가 거짓인 $p$가 있을 때이다. 2를 Δ₀ 논리식 $\neg B$에 쓰면 이것은 정확히 $k < n$인 모든 $k$마다 $B(n, k, p)$가 거짓인 $p$가 있을 때이고, 곧 $(\exists x_2 \mathrel{\dot{<}} x_1)\, \forall x_3 B$가 거짓일 때이다.

4. $B = x_2 \mathrel{\dot{<}} x_3$으로 두자. $\forall x_2 \exists x_3 B$는 모든 $k$마다 $k < p$인 $p$가 있다는 뜻이므로 $x_1$의 값과 상관없이 참이고, 정의하는 집합은 $\mathbb{Z}_{\ge 0}$이다. $\exists x_4 \forall x_2 (\exists x_3 \mathrel{\dot{<}} x_4)\, B$는 어떤 $c$가 있어 모든 $k$마다 $k < p < c$인 $p$가 있다는 뜻인데, $k = c$에서 그런 $p$가 없으므로 늘 거짓이고 정의하는 집합은 $\emptyset$이다. 2의 증명에서 상한 $c$를 한 번씩 키우는 일이 $n$번 만에 끝난다는 것을 썼는데, 여기서는 끝나지 않는다.
:::

:::exercise[참인 문장 앞에 쓸모없는 양화사 붙이기]
$\operatorname{Tru}(\Sigma_n)$과 $\operatorname{Tru}(\Pi_n)$은 [[arithmetical-sets-and-truth|산술적 집합과 참인 문장]]의 것이다. $n \ge 0$이라 하자.

1. $A$가 Σₙ 문장이면 $\forall x_1 A$는 Πₙ₊₁ 문장이고, 둘은 $\mathfrak{N}$에서 함께 참이거나 함께 거짓임을 보여라.
2. $\operatorname{Tru}(\Sigma_n)$을 $\operatorname{Tru}(\Pi_{n+1})$로 환원하는 원시 재귀 함수를 식으로 적어라. $\operatorname{sc}(x_1) = 12$이고 $\ulcorner \bot \urcorner = 3$이다.
3. $n \ge 1$이면 $\operatorname{Tru}(\Sigma_n) \le_{\mathrm{m}} \operatorname{Tru}(\Pi_n)$도 $\operatorname{Tru}(\Pi_n) \le_{\mathrm{m}} \operatorname{Tru}(\Sigma_n)$도 성립하지 않음을 보여라. $n = 0$이면 어떤가?
4. $\operatorname{Tru}(\Pi_{n+1}) \le_{\mathrm{m}} \operatorname{Tru}(\Sigma_n)$이 성립하지 않음을 보여라.
:::

:::solution
1. $A$가 Σₙ 논리식이므로 $\forall x_1 A$는 Πₙ₊₁ 논리식이고, $A$에 자유변수가 없으므로 $\forall x_1 A$에도 없다. $\mathbb{Z}_{\ge 0}$ 위의 할당 $s$를 하나 잡자. [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)(v)에 의해 $s$가 $\forall x_1 A$를 만족시키는 것은 정확히 모든 수 $m$에서 $s[m/x_1]$이 $A$를 만족시킬 때이다. $A$는 문장이므로 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (3)에 의해 이것은 정확히 $\mathfrak{N} \models A$일 때이다.

2. $a$가 Σₙ 문장의 괴델 수이면
   $$
   h(a) = \operatorname{conc}(\operatorname{app}(23, 12), a)
   $$
   로 두고, 아니면 $h(a) = 3$으로 둔다.

   Σₙ 문장의 괴델 수 전체는 산술적 집합과 참인 문장의 (5)에 의해 원시 재귀 관계이고, $a$에서 값이 $\operatorname{conc}(\operatorname{app}(23, 12), a)$인 함수는 [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (1)에 의해 원시 재귀이다. [[primitive-recursive-relation|원시 재귀 관계]]의 (5)에 의해 $h$는 원시 재귀 함수이다.

   $a = \ulcorner A \urcorner$이고 $A$가 Σₙ 문장이면 숫자항과 닫힌 항의 대입은 원시 재귀이다의 (1)에 의해 $h(a) = \ulcorner \forall x_1 A \urcorner$이다. 1에 의해 $\mathfrak{N} \models A$이면 $h(a) \in \operatorname{Tru}(\Pi_{n+1})$이고, $\mathfrak{N} \not\models A$이면 $\forall x_1 A$가 거짓이다. 서로 다른 문장은 괴델 수가 다르므로([[godel-numbering-of-strings|기호열의 괴델 수]]의 (2)(i)) 이때 $h(a) \notin \operatorname{Tru}(\Pi_{n+1})$이다. $a$가 Σₙ 문장의 괴델 수가 아니면 $a \notin \operatorname{Tru}(\Sigma_n)$이고, $h(a) = 3$은 거짓인 문장 $\bot$의 괴델 수이므로 $h(a) \notin \operatorname{Tru}(\Pi_{n+1})$이다. 그래서 $h$가 환원하는 함수이다.

3. $n \ge 1$이라 하자. 산술적 집합과 참인 문장의 (6)에 의해 $\operatorname{Tru}(\Sigma_n)$은 $\Sigma^0_n$-완전이고 $\operatorname{Tru}(\Pi_n)$은 $\Pi^0_n$-완전이다. $\operatorname{Tru}(\Sigma_n) \le_{\mathrm{m}} \operatorname{Tru}(\Pi_n)$이면 [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]의 (1)에 의해 $\operatorname{Tru}(\Sigma_n)$이 $\Pi^0_n$-집합이 되어 [[complete-sets-in-the-arithmetical-hierarchy|산술 위계의 단마다 있는 완전 집합]]의 (3)과 어긋난다. $\Sigma$와 $\Pi$를 바꾸어도 같다.

   $n = 0$이면 산술적 집합과 참인 문장의 (6)에 의해 두 집합이 같으므로, [[many-one-reduction|다대일 환원]]의 (1)에 의해 둘 다 성립한다.

4. $\operatorname{Tru}(\Pi_{n+1}) \le_{\mathrm{m}} \operatorname{Tru}(\Sigma_n)$이라 하자. $\operatorname{Tru}(\Sigma_n)$은 $\Sigma^0_n$-집합이다($n = 0$이면 결정가능 집합이므로 $\Sigma^0_0$-집합이다). 산술 위계가 닫혀 있는 연산의 (1)에 의해 $\operatorname{Tru}(\Pi_{n+1})$도 $\Sigma^0_n$-집합이다. 그런데 산술적 집합과 참인 문장의 (6)에 의해 $\operatorname{Tru}(\Pi_{n+1})$은 $\Pi^0_{n+1}$-완전이고 $n < n + 1$이므로, 산술 위계의 단마다 있는 완전 집합의 (3)에 의해 $\Sigma^0_n$-집합이 아니다. 모순이다.
:::

:::exercise[여집합이 유한집합인 정의역]
$\operatorname{dmn}$은 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이다. $C = \{e : \mathbb{Z}_{\ge 0} - \operatorname{dmn}(e) \text{는 유한집합이다}\}$라 하자. $e \in C$인 것은 정확히 어떤 $b$가 있어 모든 $x$마다 "$x \le b$이거나 $\mathrm{T}_1(e, x, s)$"인 $s$가 있을 때이므로 $C$는 $\Sigma^0_3$-집합이다. 이 문제는 $C$가 둘째 단의 어느 쪽에도 들지 않음을 보인다.

1. $C$가 $\Sigma^0_2$-집합이 아님을 보여라.
2. 수 $e$마다
   $$
   \begin{aligned}
   N_e = \{&\operatorname{pair}(x, s) : \\
   &\mathrm{T}_1(e, x, s) \text{이고} \\
   &q < s \text{인 모든 } q \text{에서} \\
   &\mathrm{T}_1(e, x, q) \text{가 아니다}\}
   \end{aligned}
   $$
   로 두자. $N_e$에서 $\operatorname{dmn}(e)$로 가는 전단사가 있음을 보여라.
3. $C$가 $\Pi^0_2$-집합이 아님을 보여라.
4. $F = \{e : \operatorname{dmn}(e) \text{는 유한집합이다}\}$라 하자. $F \cap C = \emptyset$이고 $F \cup C \ne \mathbb{Z}_{\ge 0}$임을 보여라.
:::

:::solution
$F$는 4의 집합이고 $V = \{e : \operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}\}$으로 둔다. [[totality-is-pi2-complete|전역성은 Π⁰₂-완전이고 유한성은 Σ⁰₂-완전이다]]의 (6)에 의해 $V$는 $\Sigma^0_2$-집합이 아니고 $F$는 $\Pi^0_2$-집합이 아니다.

1. 그 항목의 (1)을 $\Pi^0_2$-집합 $V$에 써서 원시 재귀 함수 $\sigma$를 얻는다. $x \in V$이면 $\operatorname{dmn}(\sigma(x)) = \mathbb{Z}_{\ge 0}$이므로 여집합은 공집합이고 $\sigma(x) \in C$이다. $x \notin V$이면 $\operatorname{dmn}(\sigma(x)) = \{u : u < y_0\}$인 $y_0$이 있고, 여집합은 $y_0$ 이상인 수 전체이다. 어떤 수 $b$도 이 집합의 상계가 아니다($b + y_0 + 1$이 원소이다). [[index-sets-in-low-levels|정의역에 관한 물음의 산술 위계에서의 자리]]의 (1)에 의해 여집합은 유한집합이 아니고 $\sigma(x) \notin C$이다. 그래서 $V \le_{\mathrm{m}} C$이다. $C$가 $\Sigma^0_2$-집합이면 [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]의 (1)에 의해 $V$도 $\Sigma^0_2$-집합이 되어 모순이다.

2. $\operatorname{pair}(x, s) \in N_e$를 $x$로 보내자. [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (2)에 의해 $\operatorname{pair}$가 전단사이므로 이것은 함수로 정해진다. $\mathrm{T}_1(e, x, s)$이므로 정의역의 (1)에 의해 $x \in \operatorname{dmn}(e)$이다. $x \in \operatorname{dmn}(e)$이면 $\mathrm{T}_1(e, x, s)$인 $s$가 있고, 그 가운데 가장 작은 것이 있다. $\operatorname{pair}(x, s) \in N_e$인 $s$는 바로 이 가장 작은 것 하나뿐이다. 그래서 전사이고 단사이다.

3. $N_e$에 들지 않는 수를 정의역으로 갖는 표기를 만든다. $\operatorname{left}$, $\operatorname{right}$는 짝짓기의 두 성분을 내는 원시 재귀 함수이다(0 이상인 정수의 짝짓기의 (4)). $z \in N_e$는
   $$
   \begin{aligned}
   &\mathrm{T}_1(e, \operatorname{left}(z), \operatorname{right}(z)) \text{이고,} \\
   &q < \operatorname{right}(z) \text{인 모든 } q \text{에서} \\
   &\mathrm{T}_1(e, \operatorname{left}(z), q) \text{가 아니다}
   \end{aligned}
   $$
   라는 조건이다. [[kleene-t-predicate|클리니의 T 관계]]의 (1)에 의해 $\mathrm{T}_1$은 원시 재귀 관계이므로 [[primitive-recursive-relation|원시 재귀 관계]]의 (2), (3), (4)에 의해 $z \in N_e$인 $\langle e, z \rangle$ 전체도, $z \notin N_e$인 $\langle e, z \rangle$ 전체도 원시 재귀 관계이다. $z \notin N_e$인 $\langle e, z, y \rangle$ 전체에 정의역의 (4)를 쓰면 원시 재귀 함수 $\rho$가 있어 모든 $e$에서
   $$
   \operatorname{dmn}(\rho(e)) = \mathbb{Z}_{\ge 0} - N_e
   $$
   이다. $\rho(e) \in C$인 것은 정확히 $N_e$가 유한집합일 때이고, 2의 전단사와 [[finite-set|유한집합과 원소의 개수]]의 (F3)과 (F4)에 의해 정확히 $\operatorname{dmn}(e)$가 유한집합일 때, 곧 $e \in F$일 때이다. 그래서 $F \le_{\mathrm{m}} C$이다. $C$가 $\Pi^0_2$-집합이면 산술 위계가 닫혀 있는 연산의 (1)에 의해 $F$도 $\Pi^0_2$-집합이 되어 모순이다.

4. $e \in F \cap C$라 하면 정의역에 관한 물음의 산술 위계에서의 자리의 (1)에 의해 $\operatorname{dmn}(e)$의 원소가 모두 $b$ 이하인 $b$와, 여집합의 원소가 모두 $b'$ 이하인 $b'$이 있다. $b + b' + 1$은 두 집합 가운데 하나에 들어야 하는데 $b$와 $b'$ 모두보다 크므로 모순이다.

   짝수 전체의 특성함수는 원시 재귀이다. $x$가 짝수라는 것은 $x = y + y$인 $y \le x$가 있다는 것이기 때문이다(원시 재귀 관계의 (1), (3), (4)). 그래서 짝수 전체는 결정가능 집합이고 [[computably-enumerable-set|계산 가능 열거 집합]]의 (1)에 의해 계산 가능 열거 집합이며, 정의역의 (2)에 의해 어떤 $e$의 $\operatorname{dmn}(e)$이다. 짝수 전체에도 홀수 전체에도 상계가 없으므로 둘 다 유한집합이 아니고, 이 $e$는 $F$에도 $C$에도 들지 않는다.
:::
