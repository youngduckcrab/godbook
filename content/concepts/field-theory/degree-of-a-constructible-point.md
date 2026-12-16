---
title: 작도할 수 있는 점의 차수
title_en: Degree of a Constructible Point
aliases: [작도할 수 있는 수의 차수, 작도할 수 있는 수는 대수적이다, degree of a constructible number]
kind: theorem
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "작도할 수 있는 점과 그 실수부, 허수부, 켤레, 절댓값은 모두 유리수를 옮긴 체 위에서 대수적이고 차수가 2 의 거듭제곱이다. 작도할 수 있는 점 전체는 유리수를 옮긴 체의 대수적 확대이지만 유한 확대는 아니다."
requires: [mathematical-induction, power-of-a-real-number, square-root-exists, nth-root, prime-number, prime-power-divisors, eisenstein-criterion, subfield, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, splitting-fields-in-complex-numbers, constructible-point, constructible-points-lie-in-quadratic-towers, constructible-coordinates, constructible-numbers-form-a-field, square-roots-of-constructible-points]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Theorem 5.3.10 과 그 증명 (p.81), Proposition 5.3.13 의 증명 (p.82); 8.3절 A specific example (p.123); 9.3절, Digression 9.3.9 (p.142)"
    checked: original
    note: "출처 Theorem 5.3.10(p.81)은 {(0, 0), (1, 0)} 에서 작도할 수 있는 점 (x, y) 의 두 좌표 x, y 가 ℚ 위에서 대수적이고 그 차수가 2 의 거듭제곱이라고 진술하고, Proposition 5.3.9 의 탑 M 과 탑 법칙, Corollary 5.1.19 로 증명한다. 이 항목의 (2)가 이것을 ℂ 의 점 z 의 실수부와 허수부로 옮긴 것이다. 출처는 바로 뒤의 Proposition 5.3.11, 5.3.12 에서 이 정리를 대우로 써서 삼등분과 배적이 불가능하다는 것을 보인다. 이 항목의 (4)가 그 대우의 꼴이고, (4)의 초월적인 경우는 Proposition 5.3.13 의 증명(p.82)이 원적 문제에 쓰는 꼴이다(π 가 초월적이라는 것은 출처가 증명 없이 'a (hard) theorem' 이라 적는다). Digression 9.3.9(p.142)는 Theorem 5.3.10 을 'the coordinates of any point constructible by ruler and compass satisfy a certain condition on their degree over Q' 로 다시 요약한다. 예 '$\\iota(\\sqrt[4]{2})$의 차수' 의 다항식 X⁴ − 2 는 출처 8.3절(p.123)이 t⁴ − 2 로 갈루아 군을 구하는 예와 같은 다항식이고, 출처도 그 기약성을 아이젠슈타인 판정법으로 얻는다."
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, Theorem 21.43 과 Corollary 21.44 와 그 뒤 문장 (p.273), Squaring the circle 문단 (p.274); 21.5절 Exercises, 연습문제 9 (p.276); 23절, Example 23.25 (p.301)"
    checked: original
    note: "출처 Theorem 21.43(p.273)의 'In particular, there exists an integer k > 0 such that [Q(α) : Q] = 2^k' 는 유리수 α 에서 [Q(α) : Q] = 1 = 2⁰ 이라 'k > 0' 이 성립하지 않는다(2단원 '작도할 수 있는 점은 이차 탑 안에 있다' 의 메모와 같은 지적이다). 이 항목의 (1)은 j 가 0 일 수 있게 진술한다. Corollary 21.44 는 'The field of all constructible numbers is an algebraic extension of Q' 이고, 그 뒤 문장 'As we can see by the field of constructible numbers, not every algebraic extension of a field is a finite extension' 은 작도할 수 있는 수의 체가 ℚ 의 유한 확대가 아니라는 것을 증명 없이 쓴다. 이 항목의 (3)이 이 두 문장이고, p.274 의 원적 문단(π 와 √π 가 초월수라서 작도할 수 없다)은 (4)의 초월적인 경우이다. (3)의 유한 확대가 아니라는 것은 2 의 2^k 제곱근의 차수가 2^k 라는 것으로 증명한다. 연습문제 9(p.276) 'Prove that Q(√3, ⁴√3, ⁸√3, . . .) is an algebraic extension of Q but not a finite extension' 은 밑이 3 인 같은 발상이다. 예 '$\\iota(\\sqrt[4]{2})$의 차수' 의 X⁴ − 2 는 Example 23.25(p.301)가 갈루아 군을 구하는 다항식 x⁴ − 2 와 같다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Judson 정리 21.43·Lemma 21.39 와 연습문제 겹침 대조, 제곱근 작도의 원과 예의 수치 다시 계산, x = 0 경계). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이고, 함수 $\iota$와 $\iota(\mathbb{Q})$는 [[complex-field|복소수체]]와 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다. 대수적, 초월적, 대수적 확대, 원소의 차수는 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], $F(z)$는 [[simple-algebraic-extension|단순 대수적 확대]], 확대체, 유한 확대, 차수 $[E : F]$는 [[extension-field|확대체]]의 것이다. 켤레 $\overline{z}$와 절댓값 $|z|$는 [[complex-conjugate|켤레복소수]]와 [[modulus-of-complex-number|복소수의 절댓값]]의 것이고, 정수의 거듭제곱 $2^j$($2^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]], $n$제곱근 $\sqrt[n]{2}$는 [[nth-root|n제곱근]]의 것이다. 아래에서 $F = \iota(\mathbb{Q})$이다.

1. (차수) $z \in \operatorname{Con}$이면 $z$는 $F$ 위에서 대수적이고, $[F(z) : F] = 2^j$인 $0$ 이상인 정수 $j$가 있다.
2. (좌표, 켤레, 절댓값) $z \in \operatorname{Con}$이면 $\iota(\operatorname{Re} z)$, $\iota(\operatorname{Im} z)$, $\overline{z}$, $\iota(|z|)$는 모두 $\operatorname{Con}$의 원소이고, 따라서 (1)에 의해 각각 $F$ 위에서 대수적이며 그 $F$ 위의 차수는 $2$의 거듭제곱이다.
3. (대수적 확대이지만 유한 확대는 아니다) $F$는 체 $\operatorname{Con}$의 부분체이고, $\operatorname{Con}$은 $F$의 대수적 확대이다. $0$ 이상인 모든 정수 $k$에서 $n = 2^k$로 두면 $\iota(\sqrt[n]{2}) \in \operatorname{Con}$이고 그 $F$ 위의 차수는 $2^k$이다. 따라서 $\operatorname{Con}$은 $F$의 유한 확대가 아니다.
4. (대우) 복소수 $z$가 $F$ 위에서 초월적이거나, $F$ 위에서 대수적이지만 그 차수가 $0$ 이상인 어떤 정수 $j$에 대해서도 $2^j$가 아니면 $z \notin \operatorname{Con}$이다. 실수 $x$에서 $\iota(x)$가 이런 복소수이면, $\operatorname{Re} z = x$이거나 $\operatorname{Im} z = x$인 $z \in \operatorname{Con}$은 없다.
:::

:::english
$\operatorname{Con}$ is as in "Constructible Points", and the map $\iota$ and $\iota(\mathbb{Q})$ are as in "The Complex Field" and "Splitting Fields Inside ℂ". Algebraic, transcendental, algebraic extension, and the degree of an element are as in "Algebraic Elements and Minimal Polynomials", $F(z)$ is as in "Simple Algebraic Extensions", and extension fields, finite extensions, and the degree $[E : F]$ are as in "Extension Fields". The conjugate $\overline{z}$ and the modulus $|z|$ are as in "Complex Conjugates" and "Modulus of a Complex Number", powers of integers $2^j$ ($2^0 = 1$) are as in "Prime Powers and Their Divisors", and the $n$th root $\sqrt[n]{2}$ is as in "nth Roots". Below, $F = \iota(\mathbb{Q})$.

1. (Degree) If $z \in \operatorname{Con}$, then $z$ is algebraic over $F$ and there is an integer $j \ge 0$ with $[F(z) : F] = 2^j$.
2. (Coordinates, conjugate, modulus) If $z \in \operatorname{Con}$, then $\iota(\operatorname{Re} z)$, $\iota(\operatorname{Im} z)$, $\overline{z}$, and $\iota(|z|)$ all belong to $\operatorname{Con}$; hence by (1) each is algebraic over $F$ and its degree over $F$ is a power of $2$.
3. (Algebraic but not finite) $F$ is a subfield of the field $\operatorname{Con}$, and $\operatorname{Con}$ is an algebraic extension of $F$. For every integer $k \ge 0$, with $n = 2^k$, we have $\iota(\sqrt[n]{2}) \in \operatorname{Con}$ and its degree over $F$ is $2^k$. Hence $\operatorname{Con}$ is not a finite extension of $F$.
4. (Contrapositive) If a complex number $z$ is transcendental over $F$, or algebraic over $F$ with degree not equal to $2^j$ for any integer $j \ge 0$, then $z \notin \operatorname{Con}$. If $x$ is a real number such that $\iota(x)$ is such a complex number, then there is no $z \in \operatorname{Con}$ with $\operatorname{Re} z = x$ or $\operatorname{Im} z = x$.
:::

## 직관

작도할 수 있는 점은 유리수에서 제곱근을 차례로 붙인 탑 안에 있고, 그런 탑의 꼭대기는 차수가 $2$의 거듭제곱입니다. 꼭대기 안의 원소의 차수는 꼭대기의 차수를 나누므로 역시 $2$의 거듭제곱입니다. (1)은 2단원의 [[constructible-points-lie-in-quadratic-towers|작도할 수 있는 점은 이차 탑 안에 있다]]에서 이미 얻은 것을 이 단원의 이름으로 다시 적은 것이고, (2)는 그것을 점의 좌표와 거리에 씁니다. 길이나 좌표로 주어진 작도 문제를 풀 때 쓰는 꼴이 (2)와 (4)입니다.

차수가 $2$의 거듭제곱이라는 것은 작도할 수 있다는 것의 필요조건입니다. 이 강의는 차수가 $2$의 거듭제곱인 대수적인 수가 늘 작도할 수 있는지, 곧 일반적인 역을 다루지 않습니다.

(3)은 차수가 $2$의 거듭제곱이라는 제한이 있어도 차수 자체는 얼마든지 커질 수 있다는 것입니다. $2$의 제곱근의 제곱근의 제곱근을 계속 취하면, 작도할 수 있는 점이면서 차수가 $2$, $4$, $8$, …인 수가 나옵니다. 그래서 $\operatorname{Con}$의 원소는 모두 대수적이지만 $\operatorname{Con}$은 $F$ 위의 유한차원 벡터공간이 아닙니다.

## 증명

:::idea
(1)은 2단원의 정리이고 (2)는 3단원 앞 항목들로 네 수가 $\operatorname{Con}$에 든다는 것을 보인 뒤 (1)을 쓴다. (3)은 $\sqrt[n]{2}$의 제곱이 $\sqrt[n/2]{2}$라는 것으로 귀납해 작도할 수 있음을 보이고, 아이젠슈타인 판정법으로 $X^{2^k} - 2$가 기약이라는 데서 차수를 얻는다. 유한 확대였다면 원소의 차수가 그 차수를 넘을 수 없다.
:::

:::hint
(3)에서 $[\operatorname{Con} : F] = d$라 가정하면 $F(\iota(\sqrt[n]{2}))$는 $\operatorname{Con}$의 부분체이므로 그 차수 $2^k$는 $d$ 이하이다. $2^d > d$를 쓴다.
:::

:::proof
"좌표의 (n)"은 [[constructible-coordinates|작도할 수 있는 점과 그 좌표]]의 (n), "체의 (n)"은 [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (n), "제곱근의 (n)"은 [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (n)이다.

**1.** [[constructible-points-lie-in-quadratic-towers|작도할 수 있는 점은 이차 탑 안에 있다]]의 (4)의 첫 문장이다.

**2.** $z \in \operatorname{Con}$이라 하자. 좌표의 (1)에 의해 $\iota(\operatorname{Re} z)$와 $\iota(\operatorname{Im} z)$는 $\operatorname{Con}$의 원소이고, 체의 (3)에 의해 $\overline{z} \in \operatorname{Con}$이며, 좌표의 (2)에 의해 $\iota(|z|) \in \operatorname{Con}$이다. 네 수에 (1)을 쓰면 된다.

**3.** 체의 (1), (2)에 의해 $\operatorname{Con}$은 $\mathbb{C}$의 부분체이고 $F \subseteq \operatorname{Con}$이며, $F$는 $\mathbb{C}$의 부분체이다([[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)). 따라서 [[extension-field|확대체]]의 (1)의 (ii)에 의해 $F$는 체 $\operatorname{Con}$의 부분체이고, $\operatorname{Con}$은 $F$의 확대체이다. (1)에 의해 $\operatorname{Con}$의 모든 원소는 $F$ 위에서 대수적이므로 $\operatorname{Con}$은 $F$의 대수적 확대이다. ($F[X]$의 다항식에 $z$를 대입한 값은 $z$를 $\operatorname{Con}$의 원소로 보든 $\mathbb{C}$의 원소로 보든 같다.)

$0$ 이상인 정수 $k$마다 $n_k = 2^k$, $x_k = \sqrt[n_k]{2}$로 두자. [[nth-root|n제곱근]]의 (1)에 의해 $0 \le x_k$이고 $x_k^{n_k} = 2$이다.

먼저 모든 $k$에서 $\iota(x_k) \in \operatorname{Con}$임을 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 0$이면 $n_0 = 1$이고 n제곱근의 (3)의 (i)에 의해 $x_0 = 2$이므로 $\iota(x_0) = \iota(2) \in F \subseteq \operatorname{Con}$이다. $\iota(x_k) \in \operatorname{Con}$이라 하자. $t = x_{k+1}^2$으로 두면 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (i)에 의해 $0 \le t$이고, 같은 항목의 (2)의 (ii)와 $2 n_k = n_{k+1}$([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 (i))에 의해
$$
t^{n_k} = x_{k+1}^{2 n_k} = x_{k+1}^{n_{k+1}} = 2
$$
이다. n제곱근의 (1)의 유일성에 의해 $t = x_k$이다. $0 \le x_{k+1}$이고 $x_{k+1}x_{k+1} = x_k$(실수의 거듭제곱의 (1))이므로 [[square-root-exists|제곱근의 존재]]의 (1)의 유일성에 의해 $x_{k+1} = \sqrt{x_k}$이다. 제곱근의 (1)에 의해 $\iota(x_{k+1}) \in \operatorname{Con}$이다.

다음으로 차수를 구한다. $2$는 [[prime-number|소수]]이고 $n_k \ge 1$이므로 [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)에 의해 $g = X^{n_k} - 2$는 $\mathbb{Q}$ 위에서 기약이다. ℂ 안의 분해체의 (2)의 (ii)에 의해 계수를 $\iota$로 옮긴 $g^{\iota} = X^{n_k} - \iota(2)$는 $F$ 위의 모닉 기약 다항식이고 차수가 $n_k$이다. $x_k$는 $g$의 실근이므로 ℂ 안의 분해체의 (2)의 (iii)에 의해 $\iota(x_k)$는 $g^{\iota}$의 근이다. [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (5)에 의해 $g^{\iota}$는 $\iota(x_k)$의 $F$ 위의 최소다항식이고, 그 차수 $n_k = 2^k$가 $\iota(x_k)$의 $F$ 위의 차수이다.

끝으로 $\operatorname{Con}$이 $F$의 유한 확대이고 $[\operatorname{Con} : F] = d$라 하자. $k = d$로 두면 $K = F(\iota(x_d))$는 $F$와 $\iota(x_d)$를 품는 $\mathbb{C}$의 부분체이고, [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $K \subseteq \operatorname{Con}$이다. 그러면 $K$는 체 $\operatorname{Con}$의 부분체이고 $F \subseteq K$이므로 확대체의 (2)의 (iii)에 의해 $[K : F] \le d$이다. 단순 대수적 확대의 (3)의 (iii)에 의해 $[K : F] = 2^d$이므로 $2^d \le d$이다. 그러나 $0$ 이상인 모든 정수 $m$에서 $m < 2^m$이다. $m = 0$이면 $0 < 1$이고, $m < 2^m$이면 $m + 1 \le 2^m < 2^m + 2^m = 2^{m+1}$이기 때문이다($1 \le 2^m$은 소수의 거듭제곱과 그 약수의 (2)). 이것은 모순이므로 $\operatorname{Con}$은 $F$의 유한 확대가 아니다.

**4.** 첫 문장은 (1)의 대우이다. 둘째 문장에서 $\operatorname{Re} z = x$이거나 $\operatorname{Im} z = x$인 $z \in \operatorname{Con}$이 있으면, (2)에 의해 $\iota(x)$는 $F$ 위에서 대수적이고 차수가 $2$의 거듭제곱이므로 가정과 어긋난다.
:::

## 예시와 반례

:::example[$\iota(\sqrt[4]{2})$의 차수]
(3)에서 $k = 2$, $n = 4$로 두면 $\iota(\sqrt[4]{2}) \in \operatorname{Con}$이고 그 최소다항식은 $X^4 - \iota(2)$, 차수는 $4 = 2^2$입니다. 증명대로 하면 $\sqrt[4]{2} = \sqrt{\sqrt{2}}$이므로 $\iota(\sqrt{2})$에 [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (1)을 한 번 더 쓴 것입니다. 수치로는 $\sqrt[4]{2} \approx 1.1892$이고 $1.1892^4 \approx 2.0000$입니다.
:::

:::counterexample[$\iota(\sqrt[6]{2})$는 작도할 수 없다]
$2$는 소수이므로 [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)에 의해 $X^6 - 2$는 $\mathbb{Q}$ 위에서 기약이고, (3)의 증명과 같이 $\iota(\sqrt[6]{2})$의 $F$ 위의 최소다항식은 $X^6 - \iota(2)$, 차수는 $6$입니다. $2^0 = 1$, $2^1 = 2$, $2^2 = 4$이고 $j \ge 3$이면 $2^j \ge 8$이므로([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)) $6$은 $2$의 거듭제곱이 아닙니다. (4)에 의해 $\iota(\sqrt[6]{2}) \notin \operatorname{Con}$이고, 실수부나 허수부가 $\sqrt[6]{2}$인 작도할 수 있는 점도 없습니다.
:::

## 확인 질문

:::check[$\iota(\tfrac{1}{2})$의 $F$ 위의 차수는 (1)의 어느 $j$에 해당하는가?]
$j = 0$입니다. $\iota(\tfrac{1}{2}) \in F$이므로 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (6)에 의해 차수는 $1 = 2^0$입니다. 그래서 (1)은 $j \ge 1$이 아니라 $j \ge 0$으로 진술합니다.
:::

:::check[(3)의 증명에서 $d = 1$이라 가정하면 어디서 어긋나는가?]
$d = 1$이면 $k = 1$, $n_1 = 2$이고 $K = F(\iota(\sqrt{2}))$의 차수는 $2^1 = 2$인데, $[K : F] \le d = 1$이어야 합니다. $2 \le 1$은 거짓이므로 모순입니다. 실제로 $[\operatorname{Con} : F] = 1$이면 [[extension-field|확대체]]의 (2)의 (ii)에 의해 $\operatorname{Con} = F$인데, $i \in \operatorname{Con}$은 실수인 복소수가 아니므로 $F$에 들지 않습니다([[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $F$의 원소는 모두 실수인 복소수입니다).
:::
