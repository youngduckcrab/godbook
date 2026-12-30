---
title: 웨더번의 작은 정리
title_en: Wedderburn's Little Theorem
aliases: [유한 나눗셈환은 체이다, 유한 나눗셈환의 가환성, 비트의 증명, Wedderburn little theorem, finite division rings are fields]
kind: theorem
field: ring-theory
msc: ["16K20", "12E15", "11T22"]
level: undergrad
summary: 원소가 유한 개인 나눗셈환은 곱셈이 가환이어서 체임을, 곱셈군의 류 방정식과 원분다항식의 값의 크기를 견주어 증명한다. 영인자가 없는 유한환과 나눗셈환의 유한 부분환이 체라는 것도 얻는다.
requires: [division-ring, field, finite-set, number-of-elements-is-unique, ring, prime-number, center-and-opposite-ring, modules-over-a-division-ring, lagrange-theorem, cyclotomic-polynomial-is-irreducible, factorization-of-x-to-the-n-minus-one, cyclotomic-polynomial, modulus-of-complex-number, class-equation, order-of-a-finite-field, quaternion]
proof: full
sources:
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/LittleWedderburn.lean:73, :149 (center_eq_top), :173 (littleWedderburn), :180 (Finite.isDomain_to_isField)"
    checked: original
    note: "형식 증명은 원소의 개수에 관한 귀납법으로 자신과 다른 부분환이 모두 가환인 경우로 줄인 다음, 류 방정식과 원분다항식의 값이 q − 1 보다 크다는 것으로 모순을 얻는다. 이 항목은 류 방정식과 원분다항식을 쓰는 점이 같고, 중심화 위의 차원을 나눗셈환 위의 가군으로 세므로 귀납법을 쓰지 않는다. (2)의 첫 문장은 180 줄의 정리이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion Algebras and Brauer group, Remark 7.8, p.85"
    checked: original
    note: "출처는 유한체를 중심으로 하는 나눗셈대수가 그 체뿐이라는 것을 웨더번의 정리라고 부르며 증명 없이 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[division-ring|나눗셈환]]은 단위원 $1 \ne 0$을 갖고 $0$이 아닌 모든 원소가 가역원인 환이다. 체는 [[field|가역원과 체]]의 것이고, 유한집합과 원소의 개수 $|\cdot|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

1. (웨더번의 작은 정리) $D$가 나눗셈환이고 유한집합이면 $D$는 체이다. 곧 $D$의 곱셈은 교환법칙을 만족한다.
2. (영인자가 없는 유한환) $R$이 단위원 $1 \ne 0$을 갖는 [[ring|환]]이고 유한집합이며, $xy = 0$이고 $x \ne 0$, $y \ne 0$인 $x, y \in R$이 없으면 $R$은 체이다. 특히 $D$가 나눗셈환이고 $R$이 $1 \in R$인 $D$의 부분환이며 유한집합이면 $R$은 체이다. $D$는 유한집합이 아니어도 된다.
3. (원소의 개수) $D$가 나눗셈환이고 유한집합이면 $|D| = p^m$인 [[prime-number|소수]] $p$와 자연수 $m$이 있다.
:::

:::english
A division ring is a ring with identity $1 \ne 0$ in which every nonzero element is a unit. Fields are those of the entry on units and fields, and finite sets and the number of elements $|\cdot|$ are those of the entries on these notions.

1. (Wedderburn's little theorem) If $D$ is a division ring and a finite set, then $D$ is a field. That is, the multiplication of $D$ is commutative.
2. (Finite rings without zero divisors) If $R$ is a ring with identity $1 \ne 0$ which is a finite set, and there are no $x, y \in R$ with $xy = 0$, $x \ne 0$, $y \ne 0$, then $R$ is a field. In particular, if $D$ is a division ring and $R$ is a subring of $D$ with $1 \in R$ which is a finite set, then $R$ is a field. $D$ itself need not be finite.
3. (Number of elements) If $D$ is a division ring and a finite set, then there are a prime number $p$ and a natural number $m$ with $|D| = p^m$.
:::

## 직관

사원수의 환은 곱셈이 가환이 아닌 나눗셈환입니다. 그런 것을 원소가 유한 개만 되게 만들 수 있을까요? 이 정리는 없다고 말합니다. 모든 원소를 나눌 수 있다는 것과 원소가 유한 개라는 것만으로, 아무도 요구하지 않은 교환법칙이 따라 나옵니다.

증명은 개수를 견주는 것입니다. 중심의 원소가 $q$개이면 $D$의 원소는 $q^n$개이고, 원소 하나와 교환되는 원소들은 $q^d$개이며 $d$는 $n$의 약수입니다. 곱셈군을 켤레류로 나누면
$$
q^n - 1 = (q - 1) + \sum \frac{q^n - 1}{q^d - 1}
$$
꼴의 식을 얻습니다. 합은 원소가 둘 이상인 켤레류를 하나씩 세는 것이고 항마다 $d < n$입니다. 여기서 $q^n - 1$과 모든 분수를 함께 나누는 수가 있습니다. $n$번째 원분다항식에 $q$를 넣은 값입니다. 그러면 이 수는 $q - 1$도 나누어야 하는데, $1$이 아닌 $1$의 거듭제곱근과 $q$ 사이의 거리는 $q - 1$보다 크므로 이 수는 $q - 1$보다 큽니다. $n = 1$이 아니면 모순입니다.

## 증명

:::idea
$Z(D)$의 원소의 개수를 $q$, $|D| = q^n$이라 하고 $n \ge 2$라 가정한다. $m = |\Phi_n(q)|$가 $D^{\times}$의 원소가 둘 이상인 켤레류의 크기를 모두 나눈다는 것을 보이고 류 방정식에 쓴다.
:::

:::hint
$d$가 $n$의 약수이고 $d < n$이면 정수 계수 다항식으로 $X^n - 1 = (X^d - 1)\,g_n\,h$이다. $g_n$은 $\Phi_n$에 대응하는 정수 계수 다항식이다.
:::

:::hint
$\zeta \ne 1$이고 $|\zeta| = 1$이면 $\operatorname{Re} \zeta < 1$이므로 $|q - \zeta| > q - 1$이다.
:::

:::proof
**1의 증명.** $Z = Z(D)$를 [[center-and-opposite-ring|환의 중심]]이라 하자. 나눗셈환의 (3)의 (ii)에 의해 $Z$는 체이다. $q = |Z|$라 하면 $0, 1 \in Z$이므로 $q \ge 2$이고, [[modules-over-a-division-ring|나눗셈환 위의 가군]]의 (5)의 (ii)에 의해 $|D| = q^n$인 정수 $n \ge 1$이 있다. $n = 1$이면 $D = Z$이므로 $D$는 체이다. $n \ge 2$라 하고 모순을 이끌어 낸다.

**중심화의 크기.** $a \in D$이고 $a \notin Z$라 하자. $C = C_D(a)$는 나눗셈환의 (3)의 (ii)에 의해 나눗셈환이고 $Z \subseteq C \subseteq D$이다. $C$의 원소는 $Z$의 원소와 교환되므로 $C$에 나눗셈환 위의 가군의 (5)의 (ii)를 $D' = Z$로 쓰면 $|C| = q^d$인 정수 $d \ge 1$이 있고, $D$에 $D' = C$로 쓰면 $|D| = |C|^{t}$인 정수 $t \ge 1$이 있다. 따라서 $q^n = q^{dt}$이고 $n = dt$이다. $a \notin Z$이므로 $C \ne D$이고 $d < n$이다.

**켤레류의 크기.** $D^{\times} = D - \{0\}$은 원소가 $q^n - 1$개인 군이다. 이 군의 중심은 $Z - \{0\}$이고 원소가 $q - 1$개이다. $a \in D^{\times}$가 $Z$에 속하지 않으면 $D^{\times}$에서 $a$의 중심화 부분군은 $C - \{0\}$이고 원소가 $q^d - 1$개이므로, [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 그 지표 $x_a$는
$$
q^n - 1 = x_a\,(q^d - 1)
$$
을 만족한다.

**원분다항식.** $j$가 자연수일 때 [[cyclotomic-polynomial-is-irreducible|원분다항식의 기약성]]의 (2)의, $\Phi_j$에 대응하는 정수 계수 다항식을 $g_j \in \mathbb{Z}[X]$라 하자. [[factorization-of-x-to-the-n-minus-one|Xⁿ − 1 의 기약 분해]]의 (2)에 의해 $X^n - 1$은 $n$의 양의 약수 $j$에 대한 $g_j$의 곱이고, $X^d - 1$은 $d$의 양의 약수 $j$에 대한 $g_j$의 곱이다. $d$의 약수는 $n$의 약수이고, $d < n$이므로 $n$은 $d$의 약수가 아니다. 그러므로 남는 약수에 대한 $g_j$의 곱을 $h$라 하면
$$
X^n - 1 = (X^d - 1)\,g_n\,h
$$
이다. $q$를 대입하면 $q^n - 1 = (q^d - 1)\,g_n(q)\,h(q)$이고, $q^d - 1 \ne 0$이므로 위의 식과 견주어 $x_a = g_n(q)\,h(q)$이다. 곧 $g_n(q)$는 $x_a$를 나눈다. 또 $g_n(q)$는 $q^n - 1$을 나눈다.

**크기.** $m = |g_n(q)|$라 하자. $g_n$의 계수를 복소수로 옮긴 것이 $\Phi_n$이고 [[cyclotomic-polynomial|원분다항식]]의 정의에 의해 $\Phi_n$은 원시 $n$제곱근 $\zeta$에 대한 $X - \zeta$의 곱이므로
$$
m = \prod_{\zeta \in \mu_n^{\mathrm{prim}}} |q - \zeta|
$$
이다. 이런 $\zeta$는 $\varphi(n) \ge 1$개 있다. $n \ge 2$이므로 $\zeta \ne 1$이다. $\zeta^n = 1$이므로 $|\zeta|^n = 1$, 곧 $|\zeta| = 1$이고, $(\operatorname{Re} \zeta)^2 + (\operatorname{Im} \zeta)^2 = 1$에서 $\operatorname{Re} \zeta \le 1$이며 등호가 성립하면 $\zeta = 1$이므로 $\operatorname{Re} \zeta < 1$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (6)에 의해
$$
\begin{aligned}
|q - \zeta| &\ge q - \operatorname{Re} \zeta \\
&> q - 1 \ge 1
\end{aligned}
$$
이다. 모든 인수가 $1$보다 크고 $q - 1$보다도 크므로 $m > q - 1$이다. 특히 $m$은 자연수이다.

**류 방정식.** $Z - \{0\}$에 속하지 않는 모든 $a \in D^{\times}$에서 $m \mid x_a$이므로 [[class-equation|류 방정식]]의 (5)를 군 $D^{\times}$와 $m$에 쓰면
$$
q^n - 1 \equiv q - 1 \pmod m
$$
이다. $m \mid q^n - 1$이므로 $m \mid q - 1$이고, $q - 1 \ge 1$이므로 $m \le q - 1$이다. 이것은 $m > q - 1$에 모순이다. 따라서 $n = 1$이고 $D$는 체이다.

**2의 증명.** $x \in R$이 $0$이 아니라 하자. $y$를 $xy$로 보내는 함수 $R \to R$은, $xy = xy'$이면 $x(y - y') = 0$이고 $y = y'$이므로 단사이다. $R$이 유한집합이므로 이 함수는 전사이고, $xy = 1$인 $y \in R$이 있다. 곧 $0$이 아닌 모든 원소가 오른쪽 역원을 가지므로 나눗셈환의 (2)의 (ii)에 의해 $R$은 나눗셈환이고, (1)에 의해 체이다. 나눗셈환의 부분환에는 나눗셈환의 (3)의 (i)에 의해 곱해서 $0$이 되는 $0$ 아닌 두 원소가 없다.

**3의 증명.** (1)에 의해 $D$는 유한체이고, [[order-of-a-finite-field|유한체의 원소 개수]]의 (3)을 쓴다.
:::

## 예시와 반례

:::example[$q = 2$, $n = 2$일 때]
가환이 아닌 나눗셈환의 원소가 $4$개이고 중심의 원소가 $2$개라고 해 봅시다. $\Phi_2 = X + 1$이므로 $m = 3$입니다. $D^{\times}$는 원소가 $3$개이고 중심은 $1$개뿐이며, 나머지 두 원소의 켤레류의 크기는 $\frac{2^2 - 1}{2 - 1} = 3$이어야 합니다. 두 원소로는 크기가 $3$인 켤레류를 만들 수 없습니다.
:::

:::counterexample[무한한 나눗셈환은 가환이 아닐 수 있다]
[[quaternion|사원수]]의 환 $\mathbf{H}$는 나눗셈환이지만 $\mathbf{i}\mathbf{j} \ne \mathbf{j}\mathbf{i}$입니다. 원소가 유한 개라는 가정을 뺄 수 없습니다.
:::

:::counterexample[나눗셈환이 아닌 유한환은 가환이 아닐 수 있다]
$M_{2 \times 2}(\mathbb{Z}_2)$는 원소가 $16$개이고 가환환이 아닙니다. $E_{1,2}E_{1,2} = O$이므로 곱해서 $0$이 되는 $0$ 아닌 원소가 있어 (2)의 가정에 맞지 않습니다.
:::

:::counterexample[곱셈군의 유한 부분군은 가환이 아닐 수 있다]
(2)는 유한 부분환에 관한 것입니다. 사원수의 환의 곱셈군에는 $\pm\mathbf{1}, \pm\mathbf{i}, \pm\mathbf{j}, \pm\mathbf{k}$로 이루어진 원소 $8$개의 부분군이 있고 이것은 아벨군이 아닙니다. 이 여덟 원소는 덧셈에 닫혀 있지 않으므로 부분환이 아닙니다.
:::

## 확인 질문

:::check[원소가 $6$개인 나눗셈환이 있는가?]
없습니다. (3)에 의해 원소의 개수는 소수의 거듭제곱인데 $6$은 그렇지 않습니다.
:::

:::check[증명에서 $m > q - 1$이라는 부등식은 $n = 1$일 때 어디서 깨지는가?]
$n = 1$이면 원시 $1$제곱근은 $\zeta = 1$ 하나이고 $m = |q - 1| = q - 1$입니다. $\zeta \ne 1$을 쓸 수 없어 모순이 생기지 않습니다.
:::
