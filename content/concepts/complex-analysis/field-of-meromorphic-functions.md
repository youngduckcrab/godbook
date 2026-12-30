---
title: 유리형 함수의 체
title_en: The Field of Meromorphic Functions on a Region
aliases: [유리형 함수체, 유리형 함수의 미분체, 영역 위의 유리함수, field of meromorphic functions, differential field of meromorphic functions]
kind: theorem
field: complex-analysis
msc: ["30D30", "12H05"]
level: undergrad
summary: 비어 있지 않은 영역 위의 유리형 함수 전체는 합과 곱으로 체를 이루고, 복소 미분으로 미분체가 되며, 그 미분 상수는 상수함수이다. 작은 영역으로의 제한은 단사 미분 준동형이고, 좌표함수와 상수가 생성하는 미분 부분체는 복소수체 위의 유리함수체이다.
requires: [principal-logarithm, meromorphic-function, pole-and-its-order, zero-derivative-on-a-region, complex-derivative, complex-derivative-rules, holomorphic-derivatives-and-cauchy-estimates, complex-field, complex-number, complex-plane-as-metric-space, limit-of-complex-function, complex-polynomial-function, field, ring, subring, subfield, ring-homomorphism, characteristic-of-a-ring, factor-theorem-for-polynomials, derivation-of-a-ring, differential-constants, differential-homomorphism, derivations-on-a-rational-function-field]
proof: full
sources:
  - ref: khovanskii-comments-on-ritt
    loc: "2.2.3절 Functional differential fields and their extensions, p.5"
    checked: original
    note: "출처는 리만 구의 연결 영역 위의 유리형 함수 전체가 체이고 좌표함수에 관한 미분을 갖는다는 것을 전제로 쓴다. 이 항목은 복소평면의 영역으로 좁히고, 체의 성질과 미분의 법칙을 극 밖의 점마다 계산해 증명한다."
  - ref: singer-differential-galois
    loc: "1.2절 What is a Linear Differential Equation?, Examples 1.2.2 의 5), p.3"
    checked: original
    note: "출처는 여러 복소변수의 연결된 열린집합 위의 유리형 함수의 체를 편미분을 갖는 미분체의 예로 증명 없이 든다. 이 항목은 변수가 하나인 경우를 증명한다."
  - ref: lebl-guide-complex-analysis
    loc: "2.4절 Exercise 2.4.13, p.50; 8.2절 Corollary 8.2.8, Remark 8.2.9, p.207"
    checked: original
    note: "출처는 영역 위의 유리형 함수 전체를 정칙함수의 환의 분수체로 보고 바이어슈트라스 곱 정리로 설명한다. 이 항목은 분수체를 거치지 않고 체의 성질을 직접 확인한다. 반례의 떨어진 두 원판의 합집합은 Exercise 2.4.13 의 b)와 Remark 8.2.9 에서 연결이 아닌 열린집합 위에 영인자가 있다는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 계산과 인용 번호를 다시 대조하고, 앞 단원에 있는 아크탄젠트의 정의가 겹치지 않게 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
유리형 함수와 그 극의 집합, 영함수가 아니라는 말, 합 $f_1 + f_2$, 곱 $f_1 f_2$, 역수 $1/f_1$은 [[meromorphic-function|유리형 함수]]의 것이다. 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 정칙함수와 복소 미분은 [[complex-derivative|복소 미분]], 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 체와 부분체는 [[field|가역원과 체]]와 [[subfield|부분체]], 환의 미분과 미분체는 [[derivation-of-a-ring|환의 미분]], $\operatorname{Const}$는 [[differential-constants|미분 상수]], 미분 준동형은 [[differential-homomorphism|미분체의 준동형]], $K(t)$와 유리함수체는 [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 것이다.

$G$는 비어 있지 않은 영역이다. $G$ 위의 유리형 함수 전체의 집합을 $\operatorname{Mer}(G)$로 쓴다. $f \in \operatorname{Mer}(G)$의 극의 집합이 $S$일 때, $z \in G$가 $S$의 원소가 아니면 $f$가 **$z$에서 정칙**이라 한다. 이때에만 값 $f(z)$가 있다.

1. (**체**)
   - (i) $\operatorname{Mer}(G)$는 합과 곱으로 체이다. $0$은 영함수이고 $1$은 값이 $1$인 상수함수이다. $-f$는 극이 $f$와 같고 값이 $-f(z)$인 함수이며, $f \ne 0$이면 $f^{-1}$은 역수 $1/f$이다. $G$ 위의 정칙함수 전체는 $1$을 원소로 갖는 부분환이다.
   - (ii) (점에서의 값) $z \in G$라 하자. $z$에서 정칙인 $f \in \operatorname{Mer}(G)$ 전체는 $1$을 원소로 갖는 부분환이고, 거기서 $f$를 $f(z)$로 보내는 함수는 $1$을 $1$로 보내는 $\mathbb{C}$로의 환 준동형이다. $f$가 $z$에서 정칙이고 $f(z) \ne 0$이면 $f^{-1}$도 $z$에서 정칙이고 그 값은 $f(z)^{-1}$이다.
2. (**미분체**) $f \in \operatorname{Mer}(G)$의 극의 집합이 $S$라 하자. 복소 미분 $f' : G - S \to \mathbb{C}$는 극의 집합이 $S$인 유리형 함수이고, $f$의 위수 $m$인 극은 $f'$의 위수 $m + 1$인 극이다. $f$를 $f'$으로 보내는 함수는 $\operatorname{Mer}(G)$의 미분이고, 이것으로 $\operatorname{Mer}(G)$는 표수가 $0$인 미분체이다. $\operatorname{Const}(\operatorname{Mer}(G))$는 상수함수 전체이고, $c$를 값이 $c$인 상수함수로 보내는 함수는 $\mathbb{C}$에서 이 체로의 환 동형사상이다. 이후 값이 $c$인 상수함수를 $c$로 쓰고 $\operatorname{Const}(\operatorname{Mer}(G)) = \mathbb{C}$로 쓴다.
3. (**제한**) $G_1$이 비어 있지 않은 영역이고 $G_1 \subseteq G$라 하자. $f \in \operatorname{Mer}(G)$의 극의 집합이 $S$이면, $f$를 $G_1 - S$로 제한한 함수는 극의 집합이 $S \cap G_1$인 $G_1$ 위의 유리형 함수이다. 이것을 $f|_{G_1}$로 쓴다. $f$를 $f|_{G_1}$로 보내는 함수 $\operatorname{Mer}(G) \to \operatorname{Mer}(G_1)$은 단사인 미분 준동형이다.
4. (**유리함수**) $z$에서의 값이 $z$인 정칙함수 $G \to \mathbb{C}$를 **좌표함수**라 하고 역시 $z$로 쓴다. $\mathbb{C}$에 좌표함수 $z$를 붙인 체 $\mathbb{C}(z) \subseteq \operatorname{Mer}(G)$는 $\mathbb{C}$ 위의 $z$의 유리함수체이다. $z' = 1$이고 $\mathbb{C}(z)$는 $\operatorname{Mer}(G)$의 미분 부분체이다. 그 원소는, 복소 다항함수 $p$와 영함수가 아닌 복소 다항함수 $h$로 $h$의 영점 밖에서 정한 $p/h$가 정하는 유리형 함수 전부이다. (3)의 제한은 $\operatorname{Mer}(G)$ 안의 $\mathbb{C}(z)$를 $\operatorname{Mer}(G_1)$ 안의 $\mathbb{C}(z)$ 위로 보낸다. 영역을 밝혀야 하면 $\mathbb{C}(z)_G$로 쓴다.
5. (**유한 개를 한꺼번에 정칙으로**) $n$이 자연수이고 $f_1, \dots, f_n \in \operatorname{Mer}(G)$이며 $U \subseteq G$가 비어 있지 않은 열린집합이라 하자. $a \in U$와 $r > 0$이 있어 $B(a, r) \subseteq U$이고, 모든 $f_j$가 $B(a, r)$의 모든 점에서 정칙이며, $0$이 아닌 $f_j$는 $B(a, r)$에서 값 $0$을 갖지 않는다.
:::

:::english
Meromorphic functions and their sets of poles, the phrase "is not the zero function", the sum $f_1 + f_2$, the product $f_1 f_2$ and the reciprocal $1/f_1$ are those of meromorphic functions on an open set. Regions, holomorphic functions, complex derivatives and open balls $B(a, r)$ have their usual meaning on this site. Fields, subfields, derivations of a ring, differential fields, $\operatorname{Const}$, differential homomorphisms, $K(t)$ and fields of rational functions are those of the items on differential fields.

$G$ is a nonempty region. The set of all meromorphic functions on $G$ is denoted $\operatorname{Mer}(G)$. If $S$ is the set of poles of $f \in \operatorname{Mer}(G)$ and $z \in G$ is not an element of $S$, we say that $f$ is **holomorphic at $z$**. Only then is there a value $f(z)$.

1. (**Field**)
   - (i) $\operatorname{Mer}(G)$ is a field under sum and product. Its $0$ is the zero function and its $1$ is the constant function with value $1$. The function $-f$ has the same poles as $f$ and the values $-f(z)$, and if $f \ne 0$ then $f^{-1}$ is the reciprocal $1/f$. The holomorphic functions on $G$ form a subring containing $1$.
   - (ii) (Values at a point) Let $z \in G$. The $f \in \operatorname{Mer}(G)$ which are holomorphic at $z$ form a subring containing $1$, and the function sending such an $f$ to $f(z)$ is a ring homomorphism to $\mathbb{C}$ sending $1$ to $1$. If $f$ is holomorphic at $z$ and $f(z) \ne 0$, then $f^{-1}$ is holomorphic at $z$ with value $f(z)^{-1}$.
2. (**Differential field**) Let $S$ be the set of poles of $f \in \operatorname{Mer}(G)$. The complex derivative $f' : G - S \to \mathbb{C}$ is a meromorphic function whose set of poles is $S$, and a pole of $f$ of order $m$ is a pole of $f'$ of order $m + 1$. The function sending $f$ to $f'$ is a derivation of $\operatorname{Mer}(G)$, and with it $\operatorname{Mer}(G)$ is a differential field of characteristic $0$. $\operatorname{Const}(\operatorname{Mer}(G))$ is the set of constant functions, and sending $c$ to the constant function with value $c$ is a ring isomorphism from $\mathbb{C}$ to this field. From now on the constant function with value $c$ is written $c$, and we write $\operatorname{Const}(\operatorname{Mer}(G)) = \mathbb{C}$.
3. (**Restriction**) Let $G_1$ be a nonempty region with $G_1 \subseteq G$. If $S$ is the set of poles of $f \in \operatorname{Mer}(G)$, then the restriction of $f$ to $G_1 - S$ is a meromorphic function on $G_1$ whose set of poles is $S \cap G_1$. It is denoted $f|_{G_1}$. The function $\operatorname{Mer}(G) \to \operatorname{Mer}(G_1)$ sending $f$ to $f|_{G_1}$ is an injective differential homomorphism.
4. (**Rational functions**) The holomorphic function $G \to \mathbb{C}$ whose value at $z$ is $z$ is called the **coordinate function** and is also written $z$. The field $\mathbb{C}(z) \subseteq \operatorname{Mer}(G)$ obtained by adjoining the coordinate function $z$ to $\mathbb{C}$ is a field of rational functions in $z$ over $\mathbb{C}$. We have $z' = 1$, and $\mathbb{C}(z)$ is a differential subfield of $\operatorname{Mer}(G)$. Its elements are exactly the meromorphic functions determined by $p/h$, defined outside the zeros of $h$, where $p$ is a complex polynomial function and $h$ is a complex polynomial function which is not the zero function. The restriction of (3) maps $\mathbb{C}(z)$ in $\operatorname{Mer}(G)$ onto $\mathbb{C}(z)$ in $\operatorname{Mer}(G_1)$. When the region has to be made explicit we write $\mathbb{C}(z)_G$.
5. (**Making finitely many functions holomorphic at once**) Let $n$ be a natural number, $f_1, \dots, f_n \in \operatorname{Mer}(G)$, and let $U \subseteq G$ be a nonempty open set. There are $a \in U$ and $r > 0$ such that $B(a, r) \subseteq U$, every $f_j$ is holomorphic at every point of $B(a, r)$, and every $f_j \ne 0$ does not take the value $0$ on $B(a, r)$.
:::

## 직관

정칙함수끼리는 나눌 수 없는 때가 많습니다. $z$는 $0$이 아닌 함수이지만 $1/z$는 $0$에서 정칙이 아닙니다. 극을 허용하면 나눗셈이 언제나 됩니다. 정수에 분수를 더해 유리수를 만든 것과 닮았습니다.

이때 영역이라는 가정, 곧 $G$가 한 덩어리라는 가정이 중요합니다. 떨어진 두 원판의 합집합에서는 한쪽에서만 $0$인 함수를 만들 수 있고, 그런 함수는 $0$이 아니면서 역수가 없습니다. 한 덩어리 위에서는 일치 정리가 이런 일을 막습니다.

극이 있는 함수들의 등식은 어떻게 확인할까요? 극은 몰려 있지 않으므로, 관련된 극을 모두 빼고 남은 점에서 복소수의 등식으로 확인하면 충분합니다. 이 항목의 증명은 거의 모두 이 방법입니다. (3)과 (5)는 거꾸로 쓰는 길입니다. 체 안의 식을 다룰 때 함수가 몇 개뿐이면, 작은 원판으로 옮겨 모두 정칙이고 $0$이 되지 않는 함수로 보아도 식은 바뀌지 않습니다.

## 증명

"유리형 (n)"은 [[meromorphic-function|유리형 함수]]의 번호이다. $T \subseteq G$가 $G$ 안에 집적점을 갖지 않는다는 말도 거기의 것이다.

:::idea
유한 개의 유리형 함수의 극을 모두 모은 집합은 $G$ 안에 집적점을 갖지 않는다. 그 밖의 점에서 두 유리형 함수의 값이 같으면 두 함수가 같으므로, 체의 성질과 미분의 법칙은 복소수의 계산과 복소 미분의 법칙으로 바뀐다.
:::

:::hint
(1)의 (ii)를 먼저 보이고, 결합법칙과 분배법칙을 극 밖의 점에서 값으로 확인하세요.
:::

:::hint
(2)에서 극 $a$ 가까이의 $f$를 $g(z)(z - a)^{-m}$으로 쓰고 미분하세요. 분자의 $a$에서의 값은 무엇입니까?
:::

:::proof
**1의 증명.** 먼저 합과 곱의 값을 본다. $f_1, f_2 \in \operatorname{Mer}(G)$의 극의 집합이 $S_1$, $S_2$이고 $z \in G - (S_1 \cup S_2)$라 하자. 유리형 (5)의 (i)과 (3)에 의해 $f_1 + f_2$와 $f_1 f_2$의 극의 집합은 $S_1 \cup S_2$의 부분집합이고, $z$에서의 값은 $f_1(z) + f_2(z)$와 $f_1(z)f_2(z)$이다. 따라서 $f_1$과 $f_2$가 $z$에서 정칙이면 합과 곱도 그렇고 값은 값의 합과 곱이다.

(i) $f, g, h \in \operatorname{Mer}(G)$라 하고 $T$를 세 함수의 극의 집합의 합집합이라 하자. 유리형 (1)에 의해 $T$는 $G$ 안에 집적점을 갖지 않는다. $z \in G - T$이면 앞의 문단에 의해 $(f + g) + h$와 $f + (g + h)$는 $z$에서 정칙이고 값은 둘 다 $f(z) + g(z) + h(z)$이다. 유리형 (2)에 의해 두 함수는 같다. 곱의 결합법칙, 두 연산의 교환법칙, 분배법칙, 그리고 영함수와 상수함수 $1$이 두 연산의 항등원이라는 것도 $z \in G - T$에서 $\mathbb{C}$의 같은 법칙으로 확인하고 유리형 (2)를 쓴다. 값이 $-1$인 상수함수와 $f$의 곱은 $z \in G - S$($S$는 $f$의 극의 집합)에서 값이 $-f(z)$이고, $f$와의 합은 영함수이다. 따라서 이것이 $-f$이다. $-f$의 극의 집합은 $S$의 부분집합이고, $f = -(-f)$이므로 거꾸로 $S$는 $-f$의 극의 집합의 부분집합이다. 두 집합은 같다.

$G$가 비어 있지 않으므로 $1 \ne 0$이다. $f \ne 0$이면 $f$는 영함수가 아니다. 정의역의 모든 점에서 값이 $0$이면 유리형 (2)에 의해 $f = 0$이기 때문이다. $G$가 영역이므로 유리형 (5)의 (ii)의 역수 $1/f$가 있다. $f$의 영점의 집합 $Z$는 $G$ 안에 집적점을 갖지 않고, $G - (S \cup Z)$에서 $f \cdot (1/f)$의 값은 $1$이므로 $f \cdot (1/f) = 1$이다. 따라서 $\operatorname{Mer}(G)$는 체이다. 정칙함수는 극의 집합이 공집합인 유리형 함수이므로, 정칙함수 전체는 $1$을 원소로 갖고 합, 곱, $-$에 닫힌 부분환이다.

(ii) 첫 문장은 처음 문단과 $-f$의 꼴에서 나온다. $f$가 $z$에서 정칙이고 $f(z) \ne 0$이면 $z \notin S \cup Z$이고, 유리형 (5)의 (ii)에 의해 $1/f$의 극의 집합은 $Z$이며 $z$에서의 값은 $1/f(z)$이다.

**2의 증명.** $G - S$는 유리형 (1)에 의해 열린집합이고, [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 $f'$은 그 위의 정칙함수이다. $a \in S$가 $f$의 위수 $m$인 극이라 하자. $a$는 $S$의 집적점이 아니고 $G$는 열린집합이므로 $B(a, r) \subseteq G$이고 $B(a, r) \cap S = \{a\}$인 $r > 0$이 있다. [[pole-and-its-order|극과 극의 위수]]의 (6)과 (1)에 의해 정칙함수 $g : B(a, r) \to \mathbb{C}$가 있어 $g(a) \ne 0$이고 $0 < |z - a| < r$에서 $f(z) = g(z)(z - a)^{-m}$이다. [[complex-derivative-rules|복소 미분의 법칙]]의 (2)–(4)에 의해 같은 $z$에서
$$
f'(z) = \frac{(z - a)g'(z) - m\,g(z)}{(z - a)^{m+1}}
$$
이다. 분자는 $B(a, r)$ 위의 정칙함수이고 $a$에서의 값은 $-m\,g(a) \ne 0$이다. 다시 극과 극의 위수의 (1)과 (6)에 의해 $a$는 $f'$의 위수 $m + 1$인 극이다. 따라서 $f'$은 극의 집합이 $S$인 유리형 함수이다.

$f_1$, $f_2$의 극의 집합이 $S_1$, $S_2$라 하고 $T = S_1 \cup S_2$라 하자. 열린집합 $G - T$ 위에서 유리형 함수 $f_1 + f_2$와 $f_1 f_2$는 점마다의 합과 곱이므로, 복소 미분의 법칙의 (1), (2)와 복소 미분의 (4)에 의해 $z \in G - T$에서
$$
\begin{aligned}
(f_1 + f_2)'(z) &= f_1'(z) + f_2'(z), \\
(f_1 f_2)'(z) &= f_1(z)f_2'(z) \\
&\quad + f_2(z)f_1'(z)
\end{aligned}
$$
이다. 유리형 (2)에 의해 $\operatorname{Mer}(G)$에서 $(f_1 + f_2)' = f_1' + f_2'$이고 $(f_1 f_2)' = f_1 f_2' + f_2 f_1'$이다. 곧 $\operatorname{Mer}(G)$는 미분체이다. 정수 $m \ge 1$에서 $m \cdot 1$은 값이 $m$인 상수함수이고 $0$이 아니므로 표수는 $0$이다([[characteristic-of-a-ring|환의 표수]]).

상수함수의 미분은 $0$이다. 거꾸로 $f' = 0$이라 하자. $f'$의 극의 집합은 $S$이고 영함수의 극의 집합은 공집합이므로 $S = \emptyset$이다. $f$는 영역 $G$ 위의 정칙함수이고 도함수가 $0$이므로 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (3)에 의해 상수함수이다. $c$를 상수함수 $c$로 보내는 함수가 환 준동형이고 $1$을 $1$로 보내는 것은 값을 비교하면 나오고, $G$가 비어 있지 않으므로 단사이다.

**3의 증명.** $S \cap G_1$은 $G_1$ 안에 집적점을 갖지 않는다. $G_1$의 점은 $G$의 점이고, $S \cap G_1$의 집적점은 $S$의 집적점이기 때문이다. $f$의 $G_1 - S$로의 제한은 정칙이고, 극과 극의 위수의 (6)에 의해 $S \cap G_1$의 모든 점은 그 극이다. 따라서 $f|_{G_1} \in \operatorname{Mer}(G_1)$이다.

$f_1$, $f_2$의 극의 집합의 합집합을 $T$라 하면, $G_1 - T$에서 $(f_1 + f_2)|_{G_1}$과 $f_1|_{G_1} + f_2|_{G_1}$의 값은 같고 곱에서도 그렇다. 유리형 (2)를 $G_1$에서 쓰면 제한은 합과 곱을 보존한다. 제한은 $1$을 $1$로 보내고, 복소 미분의 (4)의 (i)에 의해 $G_1 - S$에서 $(f|_{G_1})'$과 $f'|_{G_1}$의 값이 같으므로 두 함수는 같다. 곧 제한은 미분 준동형이고, 두 환이 체이므로 [[differential-homomorphism|미분체의 준동형]]의 (1)의 (ii)에 의해 단사이다.

**4의 증명.** $p \in \mathbb{C}[X]$의 계수가 $a_0, \dots, a_d$이면, (1)의 (ii)에 의해 $\operatorname{Mer}(G)$에서 $X$에 좌표함수를 대입한 $p(z)$는 $w \in G$에서의 값이 $\sum_{k=0}^{d} a_k w^k$인 정칙함수, 곧 [[complex-polynomial-function|복소 다항함수]]를 $G$로 제한한 것이다. $p \ne 0$이면 복소 다항함수의 영점은 유한 개이다([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)). $G$는 열린 공을 포함하므로 무한집합이고, 따라서 $p(z) \ne 0$이다. 곧 $z$는 $\mathbb{C}$ 위에서 대수적으로 독립이고 $\mathbb{C}(z)$는 $z$의 유리함수체이다. $z' = 1 \in \mathbb{C}(z)$이고 상수의 미분은 $0$이므로, 유리함수체의 미분의 (5)의 (ii)에 의해 $\mathbb{C}(z)$는 미분 부분체이다.

$\mathbb{C}(z)$의 원소는 $p(z)h(z)^{-1}$, $p, h \in \mathbb{C}[X]$, $h \ne 0$이다. (1)의 (ii)에 의해 $h$의 영점이 아닌 $w \in G$에서 그 값은 $p(w)/h(w)$이다. 유리형 (4)와 (3)에 의해 $p/h$가 정하는 유리형 함수가 있고, 유리형 (2)에 의해 그것이 $p(z)h(z)^{-1}$이다. 제한은 상수함수를 상수함수로, 좌표함수를 좌표함수로 보내는 체의 준동형이므로 $p(z)h(z)^{-1}$을 $\operatorname{Mer}(G_1)$의 $p(z)h(z)^{-1}$로 보낸다. 따라서 $\mathbb{C}(z)_G$의 상은 $\mathbb{C}(z)_{G_1}$이다.

**5의 증명.** 모든 $f_j$의 극의 집합과 $0$이 아닌 $f_j$의 영점의 집합을 모두 합한 집합을 $T$라 하자. 유리형 (5)의 (ii)와 (1)에 의해 $T$는 $G$ 안에 집적점을 갖지 않고 $G - T$는 열린집합이다. $b \in U$를 하나 잡는다. $b$는 $T$의 집적점이 아니므로 $B(b, \rho) \subseteq U$이고 $B(b, \rho) \cap T \subseteq \{b\}$인 $\rho > 0$이 있다. $a = b + \rho/2$로 두면 $a \in U$이고 $a \notin T$이다. $U \cap (G - T)$는 $a$를 원소로 갖는 열린집합이므로 그 부분집합인 $B(a, r)$가 있다. 이 공이 조건을 만족한다.
:::

## 예시와 반례

:::example[극이 서로 지워지는 합]
$G = \mathbb{C}$이고 $f_1 = \dfrac{1}{z}$, $f_2 = 1 - \dfrac{1}{z}$이라 합시다. 두 함수는 모두 $0$에서 극을 갖지만 $\operatorname{Mer}(\mathbb{C})$에서 $f_1 + f_2 = 1$입니다. $0$에서의 값도 $1$입니다. 합이 $0$에서 정칙이어도 두 함수가 $0$에서 정칙인 것은 아닙니다.
:::

:::example[탄젠트가 만족하는 미분방정식]
$\operatorname{Mer}(\mathbb{C})$에서 $s = \dfrac{\exp(iz) - \exp(-iz)}{2i}$, $c = \dfrac{\exp(iz) + \exp(-iz)}{2}$라 합시다. $s' = c$, $c' = -s$이고 $s^2 + c^2 = 1$입니다. $c$는 $0$에서의 값이 $1$이므로 $0$이 아닌 원소이고, $t = sc^{-1}$이 있습니다. 몫을 미분하면
$$
t' = \frac{s'c - sc'}{c^2} = \frac{c^2 + s^2}{c^2} = 1 + t^2
$$
입니다. 극의 자리를 하나도 구하지 않고 얻은 등식이지만 극이 아닌 모든 점에서 성립합니다.
:::

:::counterexample[떨어진 두 원판의 합집합에서는 체가 되지 않는다]
$U = B(0, 1) \cup B(3, 1)$은 열린집합이지만 영역이 아닙니다. $f$를 $B(0, 1)$에서 $1$, $B(3, 1)$에서 $0$으로, $g$를 $B(0, 1)$에서 $0$, $B(3, 1)$에서 $1$로 정하면 둘 다 정칙이고 영함수가 아닌데 $fg = 0$입니다. $f$의 역원이 있으면 $g = f^{-1}fg = 0$이 되므로 $f$에는 역원이 없습니다. 또 $f' = 0$이지만 $f$는 상수함수가 아닙니다.
:::

:::counterexample[제한은 단사이지만 전사가 아닐 수 있다]
$G = \mathbb{C}$이고 $G_1 = B(1, 1)$이라 합시다. $G_1$의 점의 실수부는 양수이므로 [[principal-logarithm|로그의 주요 분지]] $\operatorname{Log}$는 $G_1$에서 정칙이고 $\operatorname{Mer}(G_1)$의 원소입니다. $\operatorname{Log} = f|_{G_1}$인 $f \in \operatorname{Mer}(\mathbb{C})$가 있다면, 제한이 단사인 미분 준동형이므로 $f' = \dfrac{1}{z}$입니다. 그런데 (2)에 의해 $f'$의 극의 위수는 모두 $2$ 이상이고, $\dfrac{1}{z}$은 $0$에서 위수 $1$인 극을 갖습니다. 따라서 그런 $f$는 없습니다.
:::

## 확인 질문

:::check[영역 위의 유리형 함수 f 와 g 가 어떤 작은 원판에서만 같다는 것을 알면, 두 함수는 영역 전체에서 같은가?]
같습니다. 원판 $B \subseteq G$로의 제한은 (3)에 의해 단사이므로 $f|_B = g|_B$이면 $f = g$입니다. 극의 집합도 같습니다.
:::

:::check[도함수가 위수 1 인 극을 갖는 유리형 함수가 있는가?]
없습니다. (2)에 의해 $f'$의 극은 모두 $f$의 극이고, $f$의 위수 $m$인 극은 $f'$에서 위수가 $m + 1 \ge 2$입니다. 예를 들어 $\dfrac{1}{z}$은 $0$을 원소로 갖는 어떤 영역에서도 유리형 함수의 도함수가 아닙니다.
:::
