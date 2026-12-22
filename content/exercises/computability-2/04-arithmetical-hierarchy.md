---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[두 번 붙여 적은 집합의 정체]
다음 네 집합을 구하라. $x$, $y$, $z$는 $\mathbb{Z}_{\ge 0}$의 원소이다. $0 \mid z$인 것은 정확히 $z = 0$일 때이고, 모든 $x$에서 $x \mid 0$임을 떠올린다.
$$
\begin{aligned}
A_1 = \{x : {}&\text{어떤 } y \text{가 있어} \\
&\text{모든 } z \text{에서} \\
&z < y \text{이거나 } x \nmid z\} \\
A_2 = \{x : {}&\text{모든 } y \text{마다} \\
&y < z \text{이고 } xz \text{가} \\
&\text{제곱수인 } z \text{가 있다}\} \\
A_3 = \{x : {}&\text{모든 } y \text{마다} \\
&y \le z \text{이고 } z \mid x \text{인} \\
&z \text{가 있다}\} \\
A_4 = \{x : {}&\text{어떤 } y \text{가 있어} \\
&\text{모든 } z \text{에서} \\
&z \nmid x \text{이거나 } z \le y\}
\end{aligned}
$$

1. 네 집합을 원소로 적어라.
2. [[arithmetical-hierarchy|산술 위계]]의 정의에서 바로 읽을 때, 네 식은 각각 어느 단을 주는가? 네 집합이 실제로 드는 가장 낮은 단은 어디인가?
:::

:::solution
1. 차례로 구한다.
   - $A_1 = \{0\}$이다. $x = 0$이면 $y = 1$로 둔다. $z = 0$이면 $z < 1$이고 $z \ge 1$이면 $0 \nmid z$이다. $x \ge 1$이면 어떤 $y$를 잡아도 $z = xy$가 $z \ge y$이고 $x \mid z$이므로 조건을 어긴다.
   - $A_2 = \mathbb{Z}_{\ge 0}$이다. $x = 0$이면 $z = y + 1$에서 $xz = 0 = 0^2$이다. $x \ge 1$이면 $z = x(y + 1)^2$에서 $z \ge (y + 1)^2 \ge y + 1 > y$이고 $xz = (x(y + 1))^2$이다.
   - $A_3 = \{0\}$이다. $x = 0$이면 $z = y$가 $z \mid 0$을 만족한다. $x \ge 1$이면 $y = x + 1$로 둔다. $z \ge x + 1$이고 $z \mid x$이면 $x = zw$인 $w \ge 1$이 있어 $x \ge z \ge x + 1$이 되므로 그런 $z$는 없다.
   - $A_4 = \mathbb{Z}_{\ge 0} - \{0\}$이다. $x \ge 1$이면 $y = x$로 둔다. $z \mid x$이면 위에서 본 것처럼 $z \le x$이다. $x = 0$이면 어떤 $y$를 잡아도 $z = y + 1$이 $z \mid 0$이고 $z > y$이므로 조건을 어긴다.

2. 안쪽의 조건은 모두 재귀 관계이다. 나누어떨어짐은 [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (1)에 의해, $n$이 제곱수라는 것, 곧 $\exists w \le n\, (w \cdot w = n)$은 [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (3), (4)에 의해 원시 재귀이고, 나머지는 원시 재귀 관계의 (1), (2), (3)과 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)이다. 산술 위계의 (2)의 (ii)에 의해 $A_1$과 $A_4$의 식은 $\Sigma^0_2$-집합을, $A_2$와 $A_3$의 식은 $\Pi^0_2$-집합을 준다.

   그러나 $\{0\}$, $\mathbb{Z}_{\ge 0}$, $\mathbb{Z}_{\ge 0} - \{0\}$은 [[many-one-reduction|다대일 환원]]의 (5)에 의해 결정가능 집합이므로, 네 집합은 모두 산술 위계의 (2)에 의해 $0$단에 있다. 식의 모양이 주는 것은 단의 위쪽 한계이다.
:::

:::exercise[식을 적어 단의 위쪽 한계 정하기]
다음 집합마다 표시한 단에 든다는 것을 보여라. $\operatorname{dmn}$은 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이고 $\operatorname{pair}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이다.

1. $\{\operatorname{pair}(a, b) : \operatorname{dmn}(a) \cap \operatorname{dmn}(b) = \emptyset\}$은 $\Pi^0_1$-집합이다.
2. $\operatorname{dmn}(e)$의 최소 원소가 $3$인 수 $e$ 전체는 $\Delta^0_2$-집합이다.
3. $\llbracket e \rrbracket_1$이 전역이고 모든 $x$에서 $\llbracket e \rrbracket_1(x) < \llbracket e \rrbracket_1(x + 1)$인 수 $e$ 전체는 $\Pi^0_2$-집합이다.
4. 어떤 수 $c$가 있어 $c$보다 큰 $\operatorname{dmn}(a)$의 원소가 모두 $\operatorname{dmn}(b)$에 드는 $\operatorname{pair}(a, b)$ 전체는 $\Sigma^0_3$-집합이다.
5. 모든 수 $b$마다 $b$보다 크고 $\operatorname{dmn}(e)$에 들지 않는 수가 있는 $e$ 전체는 $\Pi^0_3$-집합이다.
:::

:::solution
[[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]을 "CL"로 줄여 번호를 인용한다. $\mathrm{T}_1$, $\mathrm{U}$는 [[kleene-t-predicate|클리니의 T 관계]]의 것이고 그 (1)에 의해 원시 재귀이다. "$x \in \operatorname{dmn}(e)$"인 $\langle e, x \rangle$ 전체를 $P$라 하자. 수가 정하는 부분함수의 정의역의 (1)에 의해 $P(e, x)$인 것은 정확히 $\mathrm{T}_1(e, x, s)$인 $s$가 있을 때이므로 $P$는 $\Sigma^0_1$-관계이고, [[arithmetical-hierarchy|산술 위계]]의 (3)에 의해 $P$가 아니라는 관계는 $\Pi^0_1$-관계이다. $\operatorname{left}$, $\operatorname{right}$는 짝짓기의 (4)에 의해 재귀 함수이고 모든 수 $w$는 $\operatorname{pair}(\operatorname{left}(w), \operatorname{right}(w))$이므로, CL의 (1)에 의해 $\langle a, b \rangle$에 대한 관계의 단을 정하면 짝의 집합의 단이 정해진다.

1. 조건은 "모든 $x$에서, $P(a, x)$가 아니거나 $P(b, x)$가 아니다"이다. 안쪽은 CL의 (1), (4)에 의해 $\Pi^0_1$-관계이고, "모든 $x$"를 붙여도 CL의 (3)에 의해 $\Pi^0_1$에 남는다.

2. 조건은 "$P(e, 3)$이고, $P(e, 0)$, $P(e, 1)$, $P(e, 2)$가 모두 아니다"이다. CL의 (1)에 의해 첫째는 $\Sigma^0_1$-집합을, 나머지 셋은 $\Pi^0_1$-집합을 준다. CL의 (2)에 의해 모두 $\Delta^0_2$-집합이고, CL의 (4)에 의해 교집합도 그렇다.

3. [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (1)에 의해 조건은 "모든 $x$마다 어떤 $w$가 있어, $s = \operatorname{left}(w)$, $t = \operatorname{right}(w)$에서
   $$
   \begin{gathered}
   \mathrm{T}_1(e, x, s), \quad \mathrm{T}_1(e, x + 1, t), \\
   \mathrm{U}(s) < \mathrm{U}(t)
   \end{gathered}
   $$
   이다"와 같다. 이 조건이 성립하면 $\llbracket e \rrbracket_1$은 모든 $\langle x \rangle$에서 정의되고 $\mathrm{U}(s)$, $\mathrm{U}(t)$가 $x$, $x + 1$에서의 값이다. 거꾸로는 $w = \operatorname{pair}(s, t)$로 둔다. 가운데 줄의 관계는 $\langle e, x, w \rangle$의 재귀 관계이므로 산술 위계의 (2)의 (ii)에 의해 $\Pi^0_2$-집합이다.

4. 조건은 "어떤 $c$가 있어 모든 $x$에서, $x \le c$이거나 $P(a, x)$가 아니거나 $P(b, x)$이다"이다. 세 관계는 차례로 재귀, $\Pi^0_1$, $\Sigma^0_1$이므로 CL의 (1), (2)에 의해 모두 $\Pi^0_2$-관계이고, CL의 (4)에 의해 합집합도 $\Pi^0_2$-관계이다. "모든 $x$"를 붙여도 CL의 (3)에 의해 $\Pi^0_2$이고, "어떤 $c$"를 붙이면 정의에 의해 $\Sigma^0_3$이다.

5. 조건은 "모든 $b$마다 어떤 $x$가 있어 $x > b$이고 $P(e, x)$가 아니다"이다. 안쪽은 재귀 관계와 $\Pi^0_1$-관계의 교집합이므로 CL의 (1), (2), (4)에 의해 $\Pi^0_1$-관계이다. "어떤 $x$"를 붙이면 $\Sigma^0_2$, "모든 $b$"를 붙이면 $\Pi^0_3$이다.
:::

:::exercise[함수의 그래프가 놓이는 단]
$n \ge 0$이고 $k \ge 0$이다. $k$자리 함수 $f$의 그래프는 $f(\vec{x}) = y$인 $\langle \vec{x}, y \rangle$ 전체인 $(k+1)$자리 관계이다.

1. $k$자리 함수 $f$의 그래프가 $\Sigma^0_n$-관계이면 $\Delta^0_n$-관계임을 보여라. 여기서 $f$는 모든 $\vec{x}$에서 정의되는 함수이다.
2. $A \subseteq \mathbb{Z}_{\ge 0}$가 $\Delta^0_n$-집합인 것은 정확히 특성함수 $\chi_A$의 그래프가 $\Sigma^0_n$-관계일 때임을 보여라.
3. 1에서 $\Sigma^0_n$을 $\Pi^0_n$으로 바꾸면 $n = 1$에서 거짓이 됨을, 다음 함수로 보여라. $\mathrm{T}_1(e, e, s)$인 $s$가 없으면 $f(e) = 0$이고, 있으면 그런 가장 작은 $s$에서 $f(e) = s + 1$이다.
:::

:::solution
[[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]을 "CL"로 줄여 번호를 인용하고, $f$의 그래프를 $G$로 쓴다.

1. $n = 0$이면 $\Sigma^0_0(k+1) = \Delta^0_0(k+1)$이므로([[arithmetical-hierarchy|산술 위계]]의 (2)) 보일 것이 없다. $n \ge 1$이라 하자. $f(\vec{x})$는 늘 정의되고 하나뿐이므로, $\langle \vec{x}, y \rangle \notin G$인 것은 정확히 $G(\vec{x}, z)$이고 $z \ne y$인 $z$가 있을 때이다. $G(\vec{x}, z)$인 $\langle \vec{x}, y, z \rangle$ 전체는 CL의 (1)에 의해, $z \ne y$인 것 전체는 재귀 관계이므로 CL의 (2)에 의해 $\Sigma^0_n(k+2)$의 원소이다. CL의 (4)와 (3)에 의해 $G$의 여집합은 $\Sigma^0_n(k+1)$의 원소이고, 산술 위계의 (3)에 의해 $G \in \Pi^0_n(k+1)$이다.

2. $\chi_A$의 그래프를 $G$라 하자. $G \in \Sigma^0_n(2)$이면 $x \in A$인 것은 정확히 $G(x, 1)$일 때이고 $x \notin A$인 것은 정확히 $G(x, 0)$일 때이므로, CL의 (1)에 의해 $A$와 $\mathbb{Z}_{\ge 0} - A$는 둘 다 $\Sigma^0_n$-집합이다. 산술 위계의 (3)에 의해 $A$는 $\Delta^0_n$-집합이다. 거꾸로 $A$가 $\Delta^0_n$-집합이라 하자. $G(x, y)$인 것은 정확히 "$x \in A$이고 $y = 1$"이거나 "$x \notin A$이고 $y = 0$"일 때이다. $A$와 그 여집합은 산술 위계의 (3)에 의해 둘 다 $\Sigma^0_n$-집합이므로 CL의 (1), (2), (4)에 의해 $G \in \Sigma^0_n(2)$이다.

3. $\mathrm{K}$를 [[halting-problem|정지 문제]]의 정지 집합이라 하자. 그 (1)에 의해 $f(e) = 0$인 것은 정확히 $e \notin \mathrm{K}$일 때이다. 그래프의 원소 $\langle e, y \rangle$는 다음 둘 가운데 하나를 만족하는 것이다.
   - $y = 0$이고 $e \notin \mathrm{K}$이다.
   - $y \ge 1$이고 $\mathrm{T}_1(e, e, \operatorname{pred}(y))$이며, $s < \operatorname{pred}(y)$인 모든 $s$에서 $\mathrm{T}_1(e, e, s)$가 아니다.

   앞의 것은 [[first-level-of-the-arithmetical-hierarchy|산술 위계의 첫째 단]]의 (4)와 CL의 (1), (2), (4)에 의해 $\Pi^0_1$-관계이다. 뒤의 것은 [[kleene-t-predicate|클리니의 T 관계]]의 (1), [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (4)와 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)–(4)에 의해 원시 재귀이므로 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 관계이다. CL의 (2), (4)에 의해 $f$의 그래프는 $\Pi^0_1$-관계이다.

   그래프가 $\Delta^0_1$-관계라면 $y = 0$을 넣어 얻는 $\{e : f(e) = 0\} = \mathbb{Z}_{\ge 0} - \mathrm{K}$가 CL의 (1)에 의해 $\Delta^0_1$-집합, 특히 $\Sigma^0_1$-집합이다. 이것은 첫째 단의 (4)와 어긋난다. 1의 증명에서 "$G(\vec{x}, z)$인 $z$가 있다"를 붙이는 일이 $\Pi^0_1$-관계에서는 단을 올린다.
:::

:::exercise[증인이 정확히 하나인 수]
$2$자리 재귀 관계 $R$에 대하여 $R(x, y)$인 수 $y$가 정확히 하나인 $x$ 전체를 $U_R$이라 하자.

1. $U_R$이 $\Delta^0_2$-집합임을 보여라.
2. $U_{R_1} = \mathbb{Z}_{\ge 0} - \mathrm{K}$인 재귀 관계 $R_1$과 $U_{R_2} = \mathrm{K}$인 재귀 관계 $R_2$를 만들어라. $\mathrm{K}$는 [[halting-problem|정지 문제]]의 정지 집합이다.
3. $U_R$이 $\Sigma^0_1$-집합도 $\Pi^0_1$-집합도 아닌 재귀 관계 $R$이 있음을 보여라.
:::

:::solution
[[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]을 "CL"로 줄여 번호를 인용한다. $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이고 그 (4)에 의해 원시 재귀 함수이다. 아래의 관계가 재귀 관계라는 것은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (2), (3), (6)에서 나온다.

1. $x \in U_R$인 것은 정확히 다음 두 조건이 성립할 때이다.
   - $R(x, y)$인 $y$가 있다.
   - 모든 $w$에서, $R(x, \operatorname{left}(w))$가 아니거나 $R(x, \operatorname{right}(w))$가 아니거나 $\operatorname{left}(w) = \operatorname{right}(w)$이다.

   짝짓기의 (2)에 의해 둘째는 "$R(x, y)$이고 $R(x, y')$이면 $y = y'$"이라는 말이다. 첫째는 $\Sigma^0_1$-집합을, 둘째는 $\Pi^0_1$-집합을 주므로([[arithmetical-hierarchy|산술 위계]]의 (2)의 (i)) CL의 (2)에 의해 둘 다 $\Delta^0_2$-집합이고, CL의 (4)에 의해 교집합 $U_R$도 그렇다.

2. $\mathrm{T}_1$은 [[kleene-t-predicate|클리니의 T 관계]]의 것이다. 정지 문제의 (1)에 의해 $e \in \mathrm{K}$인 것은 정확히 $\mathrm{T}_1(e, e, s)$인 $s$가 있을 때이다.
   - $R_1(e, y)$를 "$y = 0$이거나, $y \ge 1$이고 $\mathrm{T}_1(e, e, y \mathbin{\dot{-}} 1)$이다"로 둔다. $y = 0$은 늘 증인이다. $e \notin \mathrm{K}$이면 다른 증인이 없고, $e \in \mathrm{K}$이면 $\mathrm{T}_1(e, e, s)$인 $s$에서 $y = s + 1$이 또 하나의 증인이다. 그래서 $U_{R_1} = \mathbb{Z}_{\ge 0} - \mathrm{K}$이다.
   - $R_2(e, y)$를 "$\mathrm{T}_1(e, e, y)$이고, $z < y$인 모든 $z$에서 $\mathrm{T}_1(e, e, z)$가 아니다"로 둔다. $e \in \mathrm{K}$이면 증인은 $\mathrm{T}_1(e, e, s)$인 가장 작은 $s$ 하나뿐이고, $e \notin \mathrm{K}$이면 증인이 없다. 그래서 $U_{R_2} = \mathrm{K}$이다.

3. $R(x, y)$를 다음 둘 가운데 하나가 성립하는 것으로 둔다.
   - $\operatorname{left}(x) = 0$이고 $R_1(\operatorname{right}(x), y)$이다.
   - $\operatorname{left}(x) \ge 1$이고 $R_2(\operatorname{right}(x), y)$이다.

   $\operatorname{left}(x) = 0$이면 $x \in U_R$인 것은 정확히 $\operatorname{right}(x) \notin \mathrm{K}$일 때이고, $\operatorname{left}(x) \ge 1$이면 정확히 $\operatorname{right}(x) \in \mathrm{K}$일 때이다. [[arithmetical-hierarchy-theorem|산술 위계 정리]]의 (5)에 의해 $D_1 = \mathbb{Z}_{\ge 0} - \mathrm{K}$이므로 $U_R$은 그 항목의 $J_1$이고, 그 (3)에 의해 $\Sigma^0_1$-집합도 $\Pi^0_1$-집합도 아니다.
:::

:::exercise[정의역이 자기 자신 하나인 표기]
$\operatorname{dmn}$은 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이다. $A = \{e : \operatorname{dmn}(e) = \{e\}\}$라 하자.

1. $A$가 $\Delta^0_2$-집합임을 보여라.
2. $A$가 $\Sigma^0_1$-집합도 $\Pi^0_1$-집합도 아님을 보여라.
3. $A$가 $\Sigma^0_n$-완전이거나 $\Pi^0_n$-완전인 $n \ge 1$이 있는가?
:::

:::solution
수가 정하는 부분함수의 정의역을 "DN", [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]을 "CL"로 줄여 번호를 인용한다. $\mathrm{T}_1$은 [[kleene-t-predicate|클리니의 T 관계]]의 것이고 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 정지 집합이다.

1. DN의 (1), (3)에 의해 $e \in A$인 것은 정확히 다음 둘이 성립할 때이다.
   - $e \in \mathrm{K}$이다.
   - 모든 $x$와 모든 $s$에서, $x = e$이거나 $\mathrm{T}_1(e, x, s)$가 아니다.

   첫째는 [[first-level-of-the-arithmetical-hierarchy|산술 위계의 첫째 단]]의 (4)에 의해 $\Sigma^0_1$-집합을 준다. 둘째는 재귀 관계에 "모든 $s$"와 "모든 $x$"를 붙인 것이므로 정의와 CL의 (3)에 의해 $\Pi^0_1$-집합을 준다. CL의 (2), (4)에 의해 $A$는 $\Delta^0_2$-집합이다.

2. $\mathrm{K} \le_{\mathrm{m}} A$이고 $\mathbb{Z}_{\ge 0} - \mathrm{K} \le_{\mathrm{m}} A$임을 보인다. $\le_{\mathrm{m}}$은 [[many-one-reduction|다대일 환원]]의 것이다. $\langle a, e, x, y \rangle$의 두 관계
   - $R_1$: $x = e$이고 $\mathrm{T}_1(a, a, y)$이다,
   - $R_2$: $x = e$이거나 $\mathrm{T}_1(a, a, y)$이다

   는 클리니의 T 관계의 (1), [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (2), (3)과 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 관계이다. [[fixed-points-with-parameters|매개변수가 있는 고정점 정리]]의 (2)를 $m = 1$로 쓰면 원시 재귀 함수 $\nu_1$, $\nu_2$가 있어, $\mathrm{T}_1(a, a, y)$인 $y$가 있는 것이 정확히 $a \in \mathrm{K}$일 때이므로 다음과 같다.

   - $a \in \mathrm{K}$이면 $\operatorname{dmn}(\nu_1(a)) = \{\nu_1(a)\}$이고 $\operatorname{dmn}(\nu_2(a)) = \mathbb{Z}_{\ge 0}$이다.
   - $a \notin \mathrm{K}$이면 $\operatorname{dmn}(\nu_1(a)) = \emptyset$이고 $\operatorname{dmn}(\nu_2(a)) = \{\nu_2(a)\}$이다.

   그래서 $a \in \mathrm{K}$인 것은 정확히 $\nu_1(a) \in A$일 때이고, $a \notin \mathrm{K}$인 것은 정확히 $\nu_2(a) \in A$일 때이다. $A$가 $\Sigma^0_1$-집합이면 CL의 (1)에 의해 $\{a : \nu_2(a) \in A\} = \mathbb{Z}_{\ge 0} - \mathrm{K}$가 $\Sigma^0_1$-집합이고, $A$가 $\Pi^0_1$-집합이면 $\{a : \nu_1(a) \in A\} = \mathrm{K}$가 $\Pi^0_1$-집합이다. 둘 다 산술 위계의 첫째 단의 (4)와 어긋난다.

3. 없다. $\Sigma^0_1$-완전이거나 $\Pi^0_1$-완전이면 $A$는 $\Sigma^0_1$-집합이거나 $\Pi^0_1$-집합이어서 2와 어긋난다. $n \ge 2$이면 1과 CL의 (2)에 의해 $A$는 $\Sigma^0_n$-집합이면서 $\Pi^0_n$-집합이므로, [[complete-sets-in-the-arithmetical-hierarchy|산술 위계의 단마다 있는 완전 집합]]의 (3)에 의해 $\Sigma^0_n$-완전도 $\Pi^0_n$-완전도 아니다.
:::

:::exercise[보편 관계의 인자 고정과 대각 집합]
$\mathrm{V}^n_k$는 [[universal-relations-in-the-arithmetical-hierarchy|산술 위계의 보편 관계]]의 것이고, $\operatorname{S}^1_k$는 [[s-m-n-theorem|s-m-n 정리]]의 것이며, $D_n$과 $J_n$은 [[arithmetical-hierarchy-theorem|산술 위계 정리]]의 것이다. $n \ge 1$이고 $k \ge 0$이다.

1. 모든 수 $e$, $a$와 길이 $k$인 $\vec{x}$에서 다음이 성립함을 보여라.
   $$
   \begin{gathered}
   \mathrm{V}^n_{k+1}(e, a, \vec{x}) \text{인 것은 정확히} \\
   \mathrm{V}^n_k(\operatorname{S}^1_{k+n-1}(e, a), \vec{x}) \text{일 때이다.}
   \end{gathered}
   $$
2. $D_n$이 $\Pi^0_n$-완전이고 $\mathbb{Z}_{\ge 0} - D_n$이 $\Sigma^0_n$-완전임을 보여라.
3. $J_n \equiv_{\mathrm{m}} \operatorname{join}(D_n, \mathbb{Z}_{\ge 0} - D_n)$임을 보이고, 모든 $\Sigma^0_n$-집합과 모든 $\Pi^0_n$-집합이 $J_n$으로 다대일 환원됨을 보여라. $\equiv_{\mathrm{m}}$과 $\operatorname{join}$은 [[many-one-equivalence-and-join|다대일 동치와 두 집합의 결합]]의 것이다.
:::

:::solution
1. $n$에 대한 귀납으로 모든 $k$에 대해 한꺼번에 보인다. $n = 1$이라 하자. 보편 관계의 정의와 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (1)에 의해 $\mathrm{V}^1_{k+1}(e, a, \vec{x})$인 것은 정확히 $\llbracket e \rrbracket_{k+1}$이 $\langle a \rangle \frown \vec{x}$에서 정의될 때이다. s-m-n 정리의 (4)를 고정하는 인자 하나로 쓰면 이것은 정확히 $\llbracket \operatorname{S}^1_k(e, a) \rrbracket_k$가 $\vec{x}$에서 정의될 때, 곧 $\mathrm{V}^1_k(\operatorname{S}^1_k(e, a), \vec{x})$일 때이다. s-m-n 정리의 (4)는 $e$가 표기가 아니어도 성립한다.

   $n$에서 모든 $k$에 대해 성립한다고 하자. $\mathrm{V}^{n+1}_{k+1}(e, a, \vec{x})$인 것은 정확히 $\mathrm{V}^n_{k+2}(e, a, \vec{x}, y)$가 아닌 $y$가 있을 때이다. 귀납 가정을 $k$ 대신 $k + 1$로 쓰면, $\mathrm{V}^n_{k+2}(e, a, \vec{x}, y)$인 것은 정확히
   $$
   \mathrm{V}^n_{k+1}(\operatorname{S}^1_{(k+1)+n-1}(e, a), \vec{x}, y)
   $$
   일 때이다. $(k + 1) + n - 1 = k + (n + 1) - 1$이고 이 수는 $y$와 관계없으므로, 위의 $y$가 있는 것은 정확히 $\mathrm{V}^{n+1}_k(\operatorname{S}^1_{k+(n+1)-1}(e, a), \vec{x})$일 때이다.

2. $E_n = \mathbb{Z}_{\ge 0} - D_n = \{x : \mathrm{V}^n_1(x, x)\}$로 두자. 산술 위계 정리의 (2)에 의해 $E_n$은 $\Sigma^0_n$-집합이다. $B$를 $\Sigma^0_n$-집합이라 하자. "$a \in B$"인 $\langle a, z \rangle$ 전체는 [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]의 (1)에 의해 $\Sigma^0_n(2)$의 원소이므로, 보편 관계의 (2)에 의해 수 $e$가 있어 모든 $a$, $z$에서 $a \in B$인 것은 정확히 $\mathrm{V}^n_2(e, a, z)$일 때이다. 1을 $k = 1$로 쓰면 이것은 정확히 $\mathrm{V}^n_1(\operatorname{S}^1_n(e, a), z)$일 때이다. $z$는 아무 수나 되므로 $z = \operatorname{S}^1_n(e, a)$를 넣으면
   $$
   \begin{gathered}
   a \in B \text{인 것은 정확히} \\
   \operatorname{S}^1_n(e, a) \in E_n \text{일 때이다.}
   \end{gathered}
   $$
   $e$를 고정하면 $a$에서 값이 $\operatorname{S}^1_n(e, a)$인 함수는 s-m-n 정리의 (2)와 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4), (5)에 의해 재귀 함수이므로 $B \le_{\mathrm{m}} E_n$이다. 따라서 $E_n$은 $\Sigma^0_n$-완전이고, [[complete-sets-in-the-arithmetical-hierarchy|산술 위계의 단마다 있는 완전 집합]]의 (2)에 의해 $D_n$은 $\Pi^0_n$-완전이다.

3. $L_n = \operatorname{join}(D_n, E_n)$으로 두자. [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (2)와 $J_n$의 정의에 의해 $b \in D_n$인 것은 정확히 $\operatorname{pair}(0, b) \in J_n$일 때이고, $b \in E_n$인 것은 정확히 $\operatorname{pair}(1, b) \in J_n$일 때이다. 같은 항목의 (4)에 의해 두 함수는 재귀 함수이므로 $D_n \le_{\mathrm{m}} J_n$, $E_n \le_{\mathrm{m}} J_n$이고, 결합의 (3)에 의해 $L_n \le_{\mathrm{m}} J_n$이다. 거꾸로
   $$
   \begin{aligned}
   &g(x) = \\
   &\begin{cases}
   2 \operatorname{right}(x) & (\operatorname{left}(x) = 0) \\
   2 \operatorname{right}(x) + 1 & (\operatorname{left}(x) \ge 1)
   \end{cases}
   \end{aligned}
   $$
   은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3), (4)에 의해 재귀 함수이다. $\operatorname{left}(x) = 0$이면 $g(x) \in L_n$인 것은 정확히 $\operatorname{right}(x) \in D_n$일 때이고, $\operatorname{left}(x) \ge 1$이면 정확히 $\operatorname{right}(x) \in E_n$일 때이다. 이것은 $x \in J_n$의 정의이므로 $J_n \le_{\mathrm{m}} L_n$이다.

   $B$가 $\Sigma^0_n$-집합이면 2에 의해 $B \le_{\mathrm{m}} E_n$이고, $\Pi^0_n$-집합이면 $B \le_{\mathrm{m}} D_n$이다. [[many-one-reduction|다대일 환원]]의 (1)의 추이에 의해 어느 경우에나 $B \le_{\mathrm{m}} J_n$이다.
:::
