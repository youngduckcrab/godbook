---
title: 루셰 정리의 예
title_en: Examples of Rouché's Theorem
aliases: [루셰 정리로 영점 세기, counting zeros by Rouché's theorem]
kind: proposition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "루셰 정리의 고전판으로 영점을 센다. z⁶ − 6z + 1 은 원 |z| = 1 위에서 −6z 가, 원 |z| = 2 위에서 z⁶ 이 나머지보다 커서, 열린 공 B(0, 1) 에 중복도로 센 영점이 1 개, B(0, 2) 에 6 개 있고 두 원 위에는 영점이 없으므로 1 < |z| < 2 에 5 개가 있다. exp(z) − 3z² 은 원 |z| = 1 위에서 |exp z| ≤ e < 3 이므로 B(0, 1) 에 중복도로 센 영점이 2 개 있다."
requires: [rouche-theorem, number-of-zeros-in-a-disk, argument-principle-on-circles, complex-polynomial-function, complex-derivative, complex-derivative-rules, derivative-of-complex-exponential, complex-exponential-function, addition-law-of-complex-exponential, exponential-function, laws-of-exponential-function, real-power, complex-triangle-inequality, modulus-of-complex-number, power-of-a-complex-number, complex-number, complex-field, complex-plane-as-metric-space, definition-of-pi]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.4절 Counting zeros and poles, 5.4.1 소절 끝 문단 (p.138); 5.4.2 소절 Rouché's theorem, Example 5.4.4, Example 5.4.5, Exercise 5.4.8 (p.141)"
    checked: original
    note: "출처 Example 5.4.4(p.141)는 zⁿ + 1 을 반지름 1 − ε 의 원에서 상수 1 과, 반지름 1 + ε 의 원에서 zⁿ 과 비교해 영점이 모두 단위원 위에 있음을 보이고, Example 5.4.5 는 z⁴ + 12z³ + 24z² + 4z + 6 을 |z| = 1 에서 z⁴ + 24z² 와, |z| = 46 + ε 에서 z⁴ 과 비교해 단위 원판에 영점이 2 개, 원판 Δ_{46+ε}(0) 에 4 개 있음을 보인다. 이 항목의 (1)(i)과 (ii)는 원마다 큰 항과 비교하는 같은 발상이다. Exercise 5.4.8 은 z⁷ − 4z³ − 11 의 영점을 ann(0; 1, 2) 에서 세라고 한다. (1)의 (iii)은 두 원의 개수의 차로 원환의 영점을 세는 같은 발상이다. 확인 질문 '(1)의 원 $|z| = 1$ 위에서 $z^6$을 큰 쪽으로 두고 고전판을 쓸 수 있는가?'는 Example 5.4.5 가 비교할 항을 z⁴ + 24z² 로 고르는 것과 같은 발상(원 위에서 커지는 항을 고른다)이다. 예시 '원판 안의 하나뿐인 영점을 주는 적분'은 p.138 의 문단이 단순 영점 z_0 하나만 감싸는 Γ 에서 (2πi)⁻¹∫_Γ z f′/f = z_0 이라고 적는 것과 같은 발상이다."
  - ref: beck-first-course-complex-analysis
    loc: "Argument Principle and Rouché's Theorem 절, Example roucheexample, source/sec_argprinc.ptx:212–248; 9장 연습문제 ex_9_1, source/exercises-chap9.ptx:406–442"
    checked: original
    note: "출처 Example roucheexample 은 z⁵ + z⁴ + z³ + z² + z + 1 을 원 C[0, 2] 위에서 z⁵ 과 비교해(31 < 32) 영점이 모두 절댓값 2 미만임을 보인다. 이 항목의 (1)의 (ii)는 같은 발상이다. 연습문제 ex_9_1 은 닫힌 원판 D̄[0, 1] 에서 3 exp(z) − z 와 (1/3) exp(z) − z 의 영점의 개수, 1 ≤ |z| ≤ 2 에서 z⁴ − 5z + 1 의 영점의 개수를 묻고 답을 0, 1, 4 로 적는다(439줄). 이 항목의 (2)는 앞의 둘과 같은 발상(단위원 위에서 지수함수와 다항식을 비교한다)이고, (1)은 셋째와 같은 꼴이다. (1)과 같은 비교로 셋째를 세면 |z| = 1 에서 |z⁴ + 1| ≤ 2 < 5, |z| = 2 에서 |−5z + 1| ≤ 11 < 16 이므로 B(0, 1) 에 1 개, B(0, 2) 에 4 개이고 두 원 위에는 영점이 없어 1 ≤ |z| ≤ 2 에는 3 개이다. 출처가 적는 답은 4 이다. 수치로 구한 네 근의 절댓값도 약 0.2003, 1.6373, 1.7461, 1.7461 이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$N(f; a, r)$는 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 것이고, 루셰 정리의 고전판은 [[rouche-theorem|루셰 정리]]의 (2)이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]]의 것이다. 열린 공 $B(a, r)$와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 복소 다항함수는 [[complex-polynomial-function|복소 다항함수]], 복소 지수함수 $\exp$는 [[complex-exponential-function]]의 것이고, 수 $e = \exp(1)$은 [[real-power|실수 지수의 거듭제곱]]의 것이다.

1. ($z^6 - 6z + 1$) $z$에서의 값이 $p(z) = z^6 - 6z + 1$인 복소 다항함수 $p : \mathbb{C} \to \mathbb{C}$에 대하여
   - (i) $|z| = 1$인 모든 $z$에서 $p(z) \ne 0$이고 $N(p; 0, 1) = 1$이다. 따라서 $B(0, 1)$에 있는 $p$의 영점은 정확히 하나이고 그 중복도는 $1$이다.
   - (ii) $|z| = 2$인 모든 $z$에서 $p(z) \ne 0$이고 $N(p; 0, 2) = 6$이다.
   - (iii) $1 < |z| < 2$인 $p$의 영점 $z$와 $1 \le j \le m(z)$인 자연수 $j$의 순서쌍 $(z, j)$ 전체의 집합은 원소를 $5$개 갖는다. 여기서 $m(z)$는 영점 $z$의 중복도이다. 곧 $1 < |z| < 2$에 있는 $p$의 영점을 중복도로 세면 $5$개이다.
2. ($\exp(z) - 3z^2$) $z$에서의 값이 $q(z) = \exp(z) - 3z^2$인 함수 $q : \mathbb{C} \to \mathbb{C}$는 정함수이고, $|z| = 1$인 모든 $z$에서 $q(z) \ne 0$이며 $N(q; 0, 1) = 2$이다.
:::

:::english
$N(f; a, r)$ is that of the entry on the number of zeros in a disk, and the classical form of Rouché's theorem is (2) of the entry on Rouché's theorem. Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers are those of the entry on the field of complex numbers, the modulus is that of the entry on the modulus of a complex number, and powers are those of the entry on powers of a complex number. Open balls $B(a, r)$ and closed balls $C(a, r)$ are those of the entry on the metric of the complex plane. Complex polynomial functions are those of the entry on complex polynomial functions, the complex exponential $\exp$ is that of the entry on the complex exponential function, and the number $e = \exp(1)$ is that of the entry on real powers.

1. ($z^6 - 6z + 1$) For the complex polynomial function $p : \mathbb{C} \to \mathbb{C}$ whose value at $z$ is $p(z) = z^6 - 6z + 1$:
   - (i) $p(z) \ne 0$ for every $z$ with $|z| = 1$, and $N(p; 0, 1) = 1$. Hence $p$ has exactly one zero in $B(0, 1)$, and its multiplicity is $1$.
   - (ii) $p(z) \ne 0$ for every $z$ with $|z| = 2$, and $N(p; 0, 2) = 6$.
   - (iii) The set of all pairs $(z, j)$ of a zero $z$ of $p$ with $1 < |z| < 2$ and a natural number $j$ with $1 \le j \le m(z)$ has $5$ elements, where $m(z)$ is the multiplicity of the zero $z$. That is, counted with multiplicity, $p$ has $5$ zeros with $1 < |z| < 2$.
2. ($\exp(z) - 3z^2$) The function $q : \mathbb{C} \to \mathbb{C}$ whose value at $z$ is $q(z) = \exp(z) - 3z^2$ is entire, $q(z) \ne 0$ for every $z$ with $|z| = 1$, and $N(q; 0, 1) = 2$.
:::

## 직관

루셰 정리의 고전판을 쓰려면 원 위에서 다른 항들을 모두 합한 것보다 절댓값이 큰 항을 하나 찾아야 합니다. 그 항의 영점은 세기 쉬우므로, 원 안의 영점의 개수가 그 항의 영점의 개수로 정해집니다.

$z^6 - 6z + 1$에서 어느 항이 큰지는 원의 반지름에 따라 바뀝니다. 반지름이 $1$이면 $z^6$과 $1$은 절댓값이 $1$뿐이고 $-6z$는 $6$이므로 일차항이 이깁니다. 반지름이 $2$이면 $z^6$은 절댓값이 $64$이고 나머지는 많아야 $13$이므로 최고차항이 이깁니다. 두 개수 $1$과 $6$의 차가 두 원 사이의 원환에 있는 영점의 개수입니다.

$\exp(z) - 3z^2$에서는 단위원 위에서 $|\exp z| = \exp(\operatorname{Re} z)$가 많아야 $e$이고 $e < 3$이므로 $-3z^2$가 이깁니다. $-3z^2$의 영점은 $0$이고 중복도가 $2$이므로 원판 안에 영점이 중복도로 둘 있습니다.

## 증명

:::idea
원마다 큰 항 $F$와 나머지 $H$로 나누어 원 위에서 $|H| < |F|$를 삼각부등식으로 보이고, 루셰 정리의 고전판으로 $N(F + H) = N(F)$를 얻습니다. $F$는 늘 $c z^m$ 꼴이므로 그 개수는 원판 안의 영점의 개수의 (4)로 바로 읽힙니다. 원환의 개수는 (3)의 차입니다.
:::

:::hint
$|z^6 + 1| \le |z|^6 + 1$이고 $|-6z + 1| \le 6|z| + 1$입니다.
:::

:::hint
$\operatorname{Re} z \le |z|$이고 실수의 지수함수는 증가합니다.
:::

:::proof
아래에서 루셰 정리는 $G = \mathbb{C}$, $a = 0$으로 씁니다. $C(0, r) \subseteq \mathbb{C}$이므로 그 가정이 성립합니다. [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (iii)에 의해 복소 다항함수는 정함수이고, [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)에 의해 $\exp$는 정함수이며, 복소 미분의 법칙의 (1)에 의해 그 합과 차도 정함수입니다. 원판 안의 영점의 개수의 (4)는 $c(z - b)^m$ 꼴의 함수의 개수를 줍니다. 아래의 $F$, $H$는 이 증명 안의 이름입니다.

**(1)의 (i).** $F(z) = -6z = -6(z - 0)^1$, $H(z) = z^6 + 1$로 두면 $p = F + H$입니다. $|z| = 1$이면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)와 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)에 의해
$$
|H(z)| \le |z^6| + 1 = |z|^6 + 1 = 2
$$
이고, [[modulus-of-complex-number]]의 (3)과 (5)에 의해 $|F(z)| = 6|z| = 6$입니다. $2 < 6$이므로 [[rouche-theorem|루셰 정리]]의 (2)에 의해 $|z| = 1$에서 $p(z) \ne 0$이고 $N(p; 0, 1) = N(F; 0, 1)$입니다. [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 (4)의 (i)을 $c = -6$, $b = 0$, $m = 1$로 쓰면 $|0 - 0| < 1$이므로 $N(F; 0, 1) = 1$입니다. 원판 안의 영점의 개수의 (2)의 (iii)에 의해 $B(0, 1)$의 영점은 정확히 하나이고 중복도는 $1$입니다.

**(1)의 (ii).** $F(z) = z^6 = 1 \cdot (z - 0)^6$, $H(z) = -6z + 1$로 두면 $p = F + H$입니다. $|z| = 2$이면 같은 근거로
$$
\begin{aligned}
|H(z)| &\le 6|z| + 1 = 13 \\
&< 64 = 2^6 = |F(z)|
\end{aligned}
$$
입니다. 루셰 정리의 (2)에 의해 $|z| = 2$에서 $p(z) \ne 0$이고, 원판 안의 영점의 개수의 (4)의 (i)($c = 1$, $b = 0$, $m = 6$)에 의해 $N(p; 0, 2) = N(F; 0, 2) = 6$입니다.

**(1)의 (iii).** (i)과 (ii)에서 $N(p; 0, 1)$과 $N(p; 0, 2)$가 정해졌으므로 $C(0, 2)$의 영점마다 (나)가 성립합니다. 원판 안의 영점의 개수의 (3)을 $r = 1$, $r' = 2$로 쓰면, $1 \le |z| < 2$인 영점과 $1 \le j \le m(z)$인 $j$의 순서쌍 전체의 집합은 원소를 $6 - 1 = 5$개 갖습니다. (i)에 의해 $|z| = 1$인 영점은 없으므로 이 집합은 진술의 집합과 같습니다.

**(2).** $F(z) = -3z^2 = -3(z - 0)^2$, $H(z) = \exp(z)$로 두면 $q = F + H$이고 $q$는 정함수입니다. $|z| = 1$이라 합시다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해 $|H(z)| = \exp(\operatorname{Re} z)$이고, 절댓값의 (6)에 의해 $\operatorname{Re} z \le |\operatorname{Re} z| \le |z| = 1$이므로 [[exponential-function|지수함수]]의 (2)에 의해 $\exp(\operatorname{Re} z) \le \exp(1) = e$입니다. [[real-power|실수 지수의 거듭제곱]]의 (8)에 의해 $e < 3$이고, 절댓값의 (3)과 (5), 거듭제곱의 (4)에 의해 $|F(z)| = 3|z|^2 = 3$입니다. 따라서 $|H(z)| < |F(z)|$이고, 루셰 정리의 (2)에 의해 $|z| = 1$에서 $q(z) \ne 0$이며, 원판 안의 영점의 개수의 (4)의 (i)($c = -3$, $b = 0$, $m = 2$)에 의해 $N(q; 0, 1) = N(F; 0, 1) = 2$입니다.
:::

## 예시와 반례

:::example[원판 안의 하나뿐인 영점을 주는 적분]
(1)의 (i)에 의해 $B(0, 1)$에 있는 $p$의 영점은 중복도 $1$인 $z_1$ 하나이고 원 $|z| = 1$ 위에는 영점이 없습니다. [[argument-principle-on-circles|원 위의 편각 원리]]의 (3)을 정칙함수 $h(z) = z$([[complex-derivative|복소 미분]]의 (5))로 쓰면
$$
\frac{1}{2\pi i} \int_{\gamma_{0,1}} \frac{z\,p'(z)}{p(z)}\,dz = 1 \cdot z_1 = z_1
$$
입니다. 여기서 $p'(z) = 6z^5 - 6$(복소 미분의 법칙의 (4)의 (iii))이고 $\pi$는 [[definition-of-pi|원주율]]의 것입니다. 곧 영점을 구하지 않고도 그 영점을 원 위의 적분으로 나타낼 수 있습니다. 같은 방법을 $B(0, 2)$에 쓰면 오른쪽은 여섯 영점을 중복도만큼 되풀이해 더한 것이 됩니다.
:::

:::counterexample[부등식이 등호가 되는 원]
$z^2 - 2z$를 원 $|z| = 2$ 위에서 $F(z) = -2z$, $H(z) = z^2$으로 나누어 봅시다. $|z| = 2$이면 $|H(z)| = 4 = |F(z)|$이므로 고전판의 엄격한 부등식이 성립하지 않습니다. 실제로 $F + H$의 값 $z^2 - 2z = z(z - 2)$는 원 위의 점 $2$에서 $0$이므로, 루셰 정리의 결론 가운데 "원 위에서 $0$이 아니다"가 깨집니다. 이 경우 $B(0, 2)$에 있는 영점은 $0$ 하나뿐이어서 개수는 우연히 $N(F; 0, 2) = 1$과 같지만, 루셰 정리로는 그것을 알 수 없습니다.
:::

## 확인 질문

:::check[(1)의 원 $|z| = 1$ 위에서 $z^6$을 큰 쪽으로 두고 고전판을 쓸 수 있는가?]
쓸 수 없습니다. $|z| = 1$이면 역삼각부등식([[complex-triangle-inequality|복소수의 삼각부등식]]의 (4))에 의해 $|-6z + 1| \ge 6|z| - 1 = 5$이고 $|z^6| = 1$이므로, 나머지가 $z^6$보다 오히려 큽니다. 원마다 원 위에서 커지는 항을 골라야 합니다.
:::

:::check[(2)를 반지름 $1/2$인 원에서 같은 두 항으로 고전판을 써서 셀 수 있는가?]
셀 수 없습니다. $|z| = 1/2$이면 $|3z^2| = 3/4$입니다. $z = 1/2$에서는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)과 [[exponential-function|지수함수]]의 (1), (2)에 의해 $|\exp(1/2)| = \exp(1/2)$이고 $\exp(1/2) > \exp(0) = 1 > 3/4$이므로 $-3z^2$가 크지 않고, $z = -1/2$에서는 [[laws-of-exponential-function|지수함수의 법칙]]의 (4)를 $x = -1/2$에 쓰면 $\exp(-1/2) \le (1 + 1/2)^{-1}$이고 $(1 + 1/2)^{-1} = 2/3 < 3/4$이므로 $\exp$가 크지 않습니다. 그래서 어느 쪽을 큰 쪽으로 두어도 원 위의 모든 점에서 엄격한 부등식이 성립하지 않습니다.
:::
