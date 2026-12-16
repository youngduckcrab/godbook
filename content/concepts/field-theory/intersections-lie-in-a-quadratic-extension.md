---
title: 교점은 이차 확대 안에 있다
title_en: Intersection Points Lie in a Quadratic Extension
aliases: [직선과 원의 교점, 교점의 차수, intersection of lines and circles, intersection lemma]
kind: theorem
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "켤레에 닫힌 ℂ 의 부분체 K 의 점들로 그은 서로 다른 두 직선이나 원의 교점 z 는, 두 직선이면 K 에 있고, 그렇지 않으면 K 의 계수로 된 이차방정식을 만족한다. 그래서 제곱이 K 에 드는 δ 로 z ∈ K(δ) 이고 [K(z) : K] 는 1 이거나 2 이다. K 가 제곱근에 닫혀 있으면 교점은 K 에 있다."
requires: [real-number-arithmetic, square-root-exists, field, subfield, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, splitting-fields-in-complex-numbers, degree-two-extension, lines-and-circles-through-points, constructible-point, conjugation-closed-subfield]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Proposition 5.3.9 의 증명 (pp.80–81); 직선과 원의 방정식에 관한 문단 (p.78)"
    checked: original
    note: "출처 Proposition 5.3.9 의 증명(p.80)은 좌표 (x, y) 를 써서 세 경우를 나눈다. 두 직선이면 'two linearly independent equations' ax + by + c = 0, a′x + b′y + c′ = 0 을 풀어 x ∈ L 을 얻고, 직선과 원이면 b = 0 일 때 x = −c/a, 아니면 y 를 없애 L 위의 이차식을 얻으며, 두 원이면 'Subtracting, we reduce to the case of a line and a circle' 라고 적는다. 출처는 x 와 y 를 따로 다루고, 결론은 deg_L(x) ∈ {1, 2} 이다(p.80 과 p.81 첫 문단). 이 항목은 평면을 ℂ 로 두고 z 와 z̄ 의 연립식으로 z 를 한꺼번에 다루며, 밑체가 켤레에 닫혀 있다는 가정으로 계수가 밑체에 들게 한다. 출처 p.78 은 'equations of lines and circles are linear or quadratic' 이라서 작도는 일차·이차 방정식을 푸는 일이 된다고 적는다. 같은 문단은 중심이 (0, 0) 이고 (1, 0) 을 지나는 원과 그 반대 원의 교점을 (1/2, ±√3/2) 로 적고, 예시 '중심이 $0$, $1$인 두 원의 교점' 의 교점 1/2 ± (√3/2)i 가 그 점이다."
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, 세 경우의 문단과 Lemma 21.42 (pp.272–273)"
    checked: original
    note: "출처(pp.272–273)는 실수 좌표로 같은 세 경우를 다루고 Lemma 21.42 에서 'the points determined by the intersections of lines and circles in F lie in the field F(√α) for some α in F' 라고 진술한다. 출처의 식에는 다음이 있다(PDF 쪽 그림으로 확인). 두 원의 교점을 원 하나와 직선 하나로 바꾸는 곳에서 첫째 원을 'x² + y² + d₁x + e₁x + f₁ = 0' 으로 적는데, 앞 줄의 식에 따르면 e₁y 이다. 그 직선을 '(d₁ − d₂)x + b(e₂ − e₁)y + (f₂ − f₁) = 0' 으로 적는데, 두 원의 식을 빼면 (d₁ − d₂)x + (e₁ − e₂)y + (f₁ − f₂) = 0 이고, 출처의 식에는 정의되지 않은 b 가 곱해져 있으며 x 의 계수와 나머지 두 계수의 부호가 서로 반대 방향으로 적혀 있다. 근의 공식 뒤에 'α = B² − 4AC > 0' 이라 적는데, 직선이 원에 접하면 교점이 하나이고 B² − 4AC = 0 이다. 이 항목의 (2)는 δ² = B² − 4AC 의 부호를 따지지 않는다(복소수의 제곱근을 쓰므로)."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 Judson 정리 21.43 의 오식 대조, 바로 작도할 수 있는 점의 셈과 ω₈ 의 차수, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
직선, 원, "$a$, $b$를 지나는 직선", "중심이 $a$이고 $b$를 지나는 원"은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 것이고, 바로 작도할 수 있는 점은 [[constructible-point|작도할 수 있는 점]], 켤레에 닫혀 있다는 것은 [[conjugation-closed-subfield|켤레에 닫힌 부분체]]의 것이다. 대수적은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], $K(\delta)$는 [[simple-algebraic-extension|단순 대수적 확대]], 차수 $[K(z) : K]$는 [[extension-field|확대체]]의 것이다.

**설정.** $K$는 켤레에 닫힌 $\mathbb{C}$의 부분체이다. $a, b, c, d \in K$이고 $a \ne b$, $c \ne d$이다. $\mathcal{A}$는 $a$, $b$를 지나는 직선이거나 중심이 $a$이고 $b$를 지나는 원이고, $\mathcal{B}$는 $c$, $d$를 지나는 직선이거나 중심이 $c$이고 $d$를 지나는 원이며, $\mathcal{A} \ne \mathcal{B}$이다. 복소수 $z$는 $\mathcal{A}$와 $\mathcal{B}$의 원소이다.

1. (두 직선) $\mathcal{A}$와 $\mathcal{B}$가 모두 직선이면 $z \in K$이다.
2. (이차방정식) $z \in K$이거나, $A, B, C \in K$이고 $A \ne 0$이며 $Az^2 + Bz + C = 0$인 $A$, $B$, $C$가 있다. 어느 경우에도 복소수 $\delta$가 있어 $\delta^2 \in K$이고 $z \in K(\delta)$이다. 또 $z$는 $K$ 위에서 대수적이고 $[K(z) : K]$는 $1$이거나 $2$이다.
3. (제곱근에 닫힌 부분체) $K$가 "$x \in K$이고 $w^2 = x$인 모든 복소수 $w$가 $K$에 든다"를 만족하면 $z \in K$이다.
4. (바로 작도할 수 있는 점) $\Sigma \subseteq K$이고 $z$가 $\Sigma$에서 바로 작도할 수 있는 점이면, $z$에 대하여 (2)가 성립한다. $K$가 (3)의 조건을 만족하면 $z \in K$이다.
:::

:::english
Lines, circles, "the line through $a$ and $b$" and "the circle with centre $a$ passing through $b$" are as in "Lines and Circles Through Two Points"; immediately constructible points are as in "Constructible Points"; being closed under conjugation is as in "Subfields Closed Under Complex Conjugation". Algebraic elements are as in "Algebraic Elements and Minimal Polynomials", $K(\delta)$ as in "Simple Algebraic Extensions", and the degree $[K(z) : K]$ as in "Extension Fields".

**Setting.** $K$ is a subfield of $\mathbb{C}$ closed under conjugation. $a, b, c, d \in K$ with $a \ne b$ and $c \ne d$. $\mathcal{A}$ is either the line through $a$ and $b$ or the circle with centre $a$ passing through $b$; $\mathcal{B}$ is either the line through $c$ and $d$ or the circle with centre $c$ passing through $d$; and $\mathcal{A} \ne \mathcal{B}$. The complex number $z$ belongs to both $\mathcal{A}$ and $\mathcal{B}$.

1. (Two lines) If $\mathcal{A}$ and $\mathcal{B}$ are both lines, then $z \in K$.
2. (A quadratic equation) Either $z \in K$, or there are $A, B, C \in K$ with $A \ne 0$ and $Az^2 + Bz + C = 0$. In either case there is a complex number $\delta$ with $\delta^2 \in K$ and $z \in K(\delta)$. Moreover $z$ is algebraic over $K$ and $[K(z) : K]$ is $1$ or $2$.
3. (Subfields closed under square roots) If $K$ satisfies "every complex number $w$ with $w^2 = x$ for some $x \in K$ lies in $K$", then $z \in K$.
4. (Immediately constructible points) If $\Sigma \subseteq K$ and $z$ is immediately constructible from $\Sigma$, then (2) holds for $z$. If $K$ satisfies the condition of (3), then $z \in K$.
:::

## 직관

직선과 원은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 (1), (2)처럼 $z$와 $\overline{z}$의 식으로 쓰입니다. 직선은 $pz - \overline{p}\,\overline{z} = r$의 일차식이고, 원은 $z\overline{z} - \overline{a}z - a\overline{z} + e = 0$으로 $z\overline{z}$ 항이 하나 더 있습니다. $K$가 켤레에 닫혀 있으면 점들의 켤레도 $K$에 있으므로 계수가 모두 $K$에 듭니다.

교점은 이 두 식을 $z$와 $\overline{z}$의 연립방정식으로 풀어 얻습니다. 두 직선이면 일차 연립방정식이라 나눗셈만으로 풀리고, 답이 $K$에 남습니다. 직선이 하나 있으면 그 식에서 $\overline{z}$를 $z$의 일차식으로 써서 원의 식에 넣고, 두 원이면 두 식을 빼서 $z\overline{z}$ 항을 없애 직선의 꼴로 바꿉니다. 그러면 $z$의 이차방정식이 남고, 근의 공식에 제곱근이 하나 들어옵니다. 자와 컴퍼스로 한 번 작도할 때 체가 커지는 것은 많아야 제곱근 하나만큼입니다.

설정의 $\mathcal{A} \ne \mathcal{B}$는 두 경우에 쓰입니다. 두 직선의 일차 연립방정식이 한 해로 풀리는 것(평행하면 교점이 없고, 같은 직선이면 모든 점이 교점이다)과, 두 원의 식을 뺄 때 중심이 달라 $\overline{z}$의 계수가 $0$이 아닌 것입니다.

## 증명

:::idea
점의 켤레가 $K$에 있으므로 직선과 원의 식의 계수가 $K$에 든다. 두 직선은 $z$와 $\overline{z}$에 대한 일차 연립방정식이고, 행렬식이 $0$이면 두 직선이 같아진다. 직선과 원은 직선의 식으로 $\overline{z}$를 없애고, 두 원은 두 식을 빼서 직선과 원의 경우처럼 $\overline{z}$를 없앤다. 남은 $z$의 이차식에 [[degree-two-extension|차수가 2인 확대]]의 (4)를 쓴다.
:::

:::hint
두 직선 $pz - \overline{p}\,\overline{z} = r$, $qz - \overline{q}\,\overline{z} = s$에서 첫 식에 $\overline{q}$, 둘째 식에 $\overline{p}$를 곱해 빼 보세요. $p\overline{q} - q\overline{p} = 0$이면 $\lambda = q/p$가 실수인 복소수입니다.
:::

:::proof
**계수.** $K$가 켤레에 닫혀 있으므로 $\overline{a}$, $\overline{b}$, $\overline{c}$, $\overline{d} \in K$이다. [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 (1)–(3)에 의해 다음이 성립한다.

- $\mathcal{A}$가 직선이면 $p = \overline{b} - \overline{a}$, $r = pa - \overline{p}\,\overline{a}$로 두어 $p, \overline{p}, r \in K$, $p \ne 0$, $\overline{p} = b - a \ne 0$이고, 복소수 $w$가 $\mathcal{A}$의 원소인 것은 정확히 $pw - \overline{p}\,\overline{w} = r$일 때이다.
- $\mathcal{A}$가 원이면 $e = a\overline{a} - (b - a)(\overline{b} - \overline{a}) \in K$로 두어, $w$가 $\mathcal{A}$의 원소인 것은 정확히 $w\overline{w} - \overline{a}w - a\overline{w} + e = 0$일 때이다.

$\mathcal{B}$에 대해서도 $c$, $d$로 같은 것이 성립한다. 직선이면 계수를 $q = \overline{d} - \overline{c}$, $s = qc - \overline{q}\,\overline{c}$로, 원이면 상수항을 $e' = c\overline{c} - (d - c)(\overline{d} - \overline{c})$로 쓴다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)에 의해 $\iota(2) \in K$이고 $\iota(2) \ne 0$이다.

**1.** $\mathcal{A}$와 $\mathcal{B}$가 직선이면 $pz - \overline{p}\,\overline{z} = r$이고 $qz - \overline{q}\,\overline{z} = s$이다. 첫 식에 $\overline{q}$를, 둘째 식에 $\overline{p}$를 곱해 빼면 $\overline{p}\,\overline{q}\,\overline{z}$ 항이 없어져
$$
(p\overline{q} - q\overline{p})\, z = r\overline{q} - s\overline{p}
$$
이다. $D = p\overline{q} - q\overline{p}$로 둔다. $D \ne 0$이면 $z = (r\overline{q} - s\overline{p}) / D$이고, 오른쪽은 $K$의 원소로 계산한 것이므로 $z \in K$이다.

$D = 0$이라 하고 모순을 끌어낸다. $p \ne 0$이므로 $\lambda = q p^{-1}$로 둘 수 있다. [[complex-conjugate|켤레복소수]]의 (2)에 의해 $\overline{\lambda} = \overline{q}\,\overline{p}^{-1}$이다. $p\overline{q} = q\overline{p}$의 양쪽을 $0$이 아닌 $p\overline{p}$로 나누면 $\overline{q}\,\overline{p}^{-1} = q p^{-1}$, 곧 $\overline{\lambda} = \lambda$이고, 켤레복소수의 (4)에 의해 $\lambda$는 실수인 복소수이다. $q \ne 0$이므로 $\lambda \ne 0$이다. $q = \lambda p$이고 $\overline{q} = \overline{\lambda}\,\overline{p} = \lambda\overline{p}$이므로, 모든 복소수 $w$에서
$$
qw - \overline{q}\,\overline{w} = \lambda\,(pw - \overline{p}\,\overline{w})
$$
이다. $w = z$로 두면 $s = \lambda r$이다. 따라서 $qw - \overline{q}\,\overline{w} = s$인 것은 정확히 $\lambda(pw - \overline{p}\,\overline{w}) = \lambda r$일 때, 곧 ($\lambda \ne 0$이므로) $pw - \overline{p}\,\overline{w} = r$일 때이다. 위의 "계수"에 의해 $w \in \mathcal{B}$인 것은 정확히 $w \in \mathcal{A}$일 때이므로 $\mathcal{A} = \mathcal{B}$이고, 이것은 설정에 어긋난다.

**2.** 경우를 나눈다.

(가) 둘 다 직선이면 (1)에 의해 $z \in K$이다.

(나) 하나가 직선이고 다른 하나가 원일 때. 두 이름을 바꿔 쓰면 되므로 $\mathcal{A}$가 직선이고 $\mathcal{B}$가 원이라 하자. $\overline{p} \ne 0$이므로 직선의 식에서 $\overline{z} = (pz - r)\,\overline{p}^{-1}$이다. 원의 식 $z\overline{z} - \overline{c}z - c\overline{z} + e' = 0$에 $\overline{p}$를 곱하고 $\overline{p}\,\overline{z} = pz - r$을 넣으면
$$
\begin{aligned}
&z(pz - r) - \overline{c}\,\overline{p}\, z \\
&\quad - c(pz - r) + e'\overline{p} = 0,
\end{aligned}
$$
곧 $A = p$, $B = -r - \overline{c}\,\overline{p} - cp$, $C = cr + e'\overline{p}$로 두어 $Az^2 + Bz + C = 0$이다. $A, B, C \in K$이고 $A = p \ne 0$이다.

(다) 둘 다 원일 때. 먼저 $c \ne a$임을 보인다. $c = a$이면 두 원의 식을 빼서 $\overline{a}z$와 $a\overline{z}$의 항이 없어지므로 $e = e'$이다. [[complex-conjugate|켤레복소수]]의 (2)와 [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $(b - a)(\overline{b} - \overline{a}) = \iota(|b - a|^2)$이므로 $e = a\overline{a} - \iota(|b - a|^2)$이고 $e' = a\overline{a} - \iota(|d - a|^2)$이므로 $\iota(|b - a|^2) = \iota(|d - a|^2)$이다. $\iota$가 단사이고([[complex-field|복소수체]]의 (2)) 두 절댓값이 $0$ 이상이므로 [[square-root-exists|제곱근의 존재]]의 (2)의 $\sqrt{xx} = x$에 의해 $|b - a| = \sqrt{|b - a|^2} = \sqrt{|d - a|^2} = |d - a|$이다. 두 점으로 정하는 직선과 원의 (5)에 의해 $\mathcal{A} = \mathcal{B}$이고, 이것은 설정에 어긋난다. 따라서 $c \ne a$이다.

$u = \overline{c} - \overline{a}$, $f = e - e'$로 두면 $u, \overline{u}, f \in K$이고, $\overline{u} = c - a \ne 0$이므로 $u \ne 0$이다. 첫째 원의 식에서 둘째 원의 식을 빼면
$$
uz + \overline{u}\,\overline{z} + f = 0
$$
이다. 첫째 원의 식 $z\overline{z} - \overline{a}z - a\overline{z} + e = 0$에 $\overline{u}$를 곱하고 $\overline{u}\,\overline{z} = -(uz + f)$를 넣으면
$$
\begin{aligned}
&-z(uz + f) - \overline{a}\,\overline{u}\, z \\
&\quad + a(uz + f) + e\overline{u} = 0,
\end{aligned}
$$
곧 $A = -u$, $B = -f - \overline{a}\,\overline{u} + au$, $C = af + e\overline{u}$로 두어 $Az^2 + Bz + C = 0$이다. $A, B, C \in K$이고 $A \ne 0$이다.

(가)–(다)에서 $z \in K$이거나 $A \ne 0$인 이차방정식이 있다. $z \in K$이면 $\delta = z$로 둔다. $\delta^2 = zz \in K$이고 $z \in K(\delta)$이다. [[degree-two-extension|차수가 2인 확대]]의 (2)를 $\beta = z$에 쓰면 $z$는 $K$ 위에서 대수적이고, 그 (i)에 의해 $K(z) = K$, $[K(z) : K] = 1$이다. 이차방정식이 있으면 차수가 2인 확대의 (4)에 의해 $\delta = 2Az + B$로 두어 $\delta^2 = B^2 - 4AC \in K$이고 $z = (\delta - B)/(2A)$이며, $z$와 $\delta$는 $K$ 위에서 대수적이고 $K(z) = K(\delta)$, $[K(z) : K]$는 $1$이거나 $2$이다. 특히 $z \in K(z) = K(\delta)$이다.

**3.** (2)의 $\delta$에서 $\delta^2 \in K$이므로 가정에 의해 $\delta \in K$이다. $z \in K$인 경우는 끝났다. 이차방정식이 있는 경우에는 $z = (\delta - B)/(2A)$이고 $2A = \iota(2)A \ne 0$이므로, 오른쪽은 $K$의 원소로 계산한 것이고 $z \in K$이다.

**4.** $z$가 $\Sigma$에서 바로 작도할 수 있는 점이면, [[constructible-point|작도할 수 있는 점]]의 정의에 의해 $\Sigma$로 그은 직선과 원 가운데 서로 다른 두 개 $\mathcal{A}$, $\mathcal{B}$가 $z$를 원소로 가진다. $\mathcal{A}$는 $a \ne b$인 $a, b \in \Sigma$로 그은 것이고 $\mathcal{B}$는 $c \ne d$인 $c, d \in \Sigma$로 그은 것이며, $\Sigma \subseteq K$이므로 $a, b, c, d \in K$이다. 따라서 설정이 성립하고, (2)와 (3)을 쓴다.
:::

## 예시와 반례

:::example[중심이 $0$, $1$인 두 원의 교점]
$K = \iota(\mathbb{Q})$는 [[conjugation-closed-subfield|켤레에 닫힌 부분체]]의 (2)에 의해 켤레에 닫혀 있습니다. $a = 0$, $b = 1$, $c = 1$, $d = 0$으로 두고 $\mathcal{A}$, $\mathcal{B}$를 중심이 $0$이고 $1$을 지나는 원, 중심이 $1$이고 $0$을 지나는 원이라 합시다. 증명의 (다)를 따라가면 $e = 0 - 1 = -1$, $e' = 1 - 1 = 0$, $u = \overline{1} - \overline{0} = 1$, $f = -1$이고
$$
\begin{gathered}
A = -1, \quad B = 1 - 0 + 0 = 1, \\
C = 0 + (-1) \cdot 1 = -1
\end{gathered}
$$
이므로 교점은 $-z^2 + z - 1 = 0$, 곧 $z^2 - z + 1 = 0$을 만족합니다. $\delta = 2Az + B = 1 - 2z$이고 $\delta^2 = B^2 - 4AC = 1 - 4 = -3$입니다. 실제로 교점 $z = 1/2 \pm (\sqrt{3}/2)i$에서 $\delta = \mp\sqrt{3}\,i$이고 $\delta^2 = -3$입니다. $z$는 실수인 복소수가 아니므로 $z \notin K$이고, $[K(z) : K] = 2$입니다.
:::

:::counterexample[켤레에 닫히지 않은 부분체에서 계수가 밖으로 나가는 예]
설정에서 $K$가 켤레에 닫혀 있다는 가정을 빼면 직선의 식의 계수가 $K$에 들지 않을 수 있습니다. [[conjugation-closed-subfield|켤레에 닫힌 부분체]]의 반례처럼 $w = \iota(\sqrt[3]{2})\,\varepsilon$, $\varepsilon = -1/2 + (\sqrt{3}/2)i$, $K = \iota(\mathbb{Q})(w)$라 하면 $K$는 켤레에 닫혀 있지 않고 $\overline{w} \notin K$입니다. $0$, $w$를 지나는 직선의 식의 계수 $p = \overline{w} - \overline{0} = \overline{w}$는 $K$에 들지 않습니다.

그래도 교점이 $K$에 들 수는 있습니다. 예컨대 $0$, $w$를 지나는 직선과 $0$, $1$을 지나는 직선의 교점은 $0 \in K$입니다. 반례가 보이는 것은 이 항목의 증명이 쓰는 계수의 길이 막힌다는 것입니다.
:::

## 확인 질문

:::check[중심이 같은 서로 다른 두 원은 만나는가?]
만나지 않습니다. 증명의 (다)의 첫 문단은 두 원이 공통점 $z$를 가지고 중심이 같으면 $e = e'$이 되어 두 원이 같다는 것을 보였습니다. 따라서 중심이 같은 서로 다른 두 원에는 공통점이 없습니다. 이것은 반지름이 다르다는 뜻이고, [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 (5)와 맞습니다.
:::

:::check[직선이 원에 접할 때 (2)의 $\delta$는 무엇인가?]
$\delta = 0$입니다. 예컨대 $K = \iota(\mathbb{Q})$, $0$, $1$을 지나는 직선과 중심이 $i$이고 $0$을 지나는 원에서, 증명의 (나)를 따르면 $p = 1$, $r = 0$, $c = i$, $e' = i \cdot (-i) - (0 - i)(0 + i) = 1 - 1 = 0$이므로 $A = 1$, $B = 0 - (-i) \cdot 1 - i \cdot 1 = 0$, $C = 0$입니다. 교점은 $z^2 = 0$의 근 $z = 0$ 하나이고, $\delta = 2Az + B = 0$, $\delta^2 = B^2 - 4AC = 0$입니다.
:::
