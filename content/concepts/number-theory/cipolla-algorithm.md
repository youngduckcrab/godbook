---
title: 치폴라 알고리즘
title_en: Cipolla's Algorithm
aliases: [치폴라, Cipolla algorithm, square roots modulo a prime by a quadratic extension]
kind: method
field: number-theory
msc: ["11Y16", "11A15", "11T06"]
level: undergrad
summary: 홀수인 소수 p = 2m + 1 과 법 p 의 이차잉여 a 에서, t^2 − a 가 이차비잉여인 t 를 하나 찾아 법 p 의 정수에 t^2 − a 의 제곱근을 붙인 체에서 (m + 1) 제곱을 한 번 하면 a 의 제곱근이 나온다. 쓸 수 있는 t 는 p 개 가운데 정확히 m 개이다.
requires: [quadratic-extension-ring-modulo-n, prime-number, congruence-modulo-n, congruence-arithmetic, residues-modulo-n, inverse-modulo-n, finite-set, disjoint-union-count, quadratic-residue, euler-criterion, square-roots-modulo-p, finite-products-in-a-commutative-ring, power-by-repeated-squaring-in-a-ring, uniform-distribution]
sources:
  - ref: oi-wiki-primality-and-factoring
    loc: "二次剩余, Cipolla 算法 소절 quad-residue.md:345–423; Bostan–Mori 算法 소절 quad-residue.md:430–434; Legendre 算法 소절 quad-residue.md:450–479"
    checked: original
    note: "출처는 (r − x)^{(p+1)/2} 을 x^2 − (r^2 − a) 를 법으로 구하고(370–423행), r^2 − a 가 이차잉여인 경우를 순서쌍으로 세어 그런 r 이 (p + 1)/2 개이고 r 하나를 골라 이차비잉여를 얻을 확률이 (p − 1)/(2p), 기대 횟수가 2p/(p − 1) 이라고 적는다(367–368행). 이 확률은 (나)의 m/p 와 같은 수이고, (나)도 같은 순서쌍 (t, y) 를 센다. 출처는 답이 x 를 품지 않는다는 것을 귀류법으로 보이고(413–423행), 이 항목은 체에서 a 의 제곱근이 둘뿐이라는 것으로 보인다. Bostan–Mori 소절은 같은 알고리즘을 기약다항식 x^2 − tx + a 를 법으로 x^{(p+1)/2} 을 구하는 꼴로 적는다. Legendre 소절은 r^2 − a 가 이차비잉여인 r 을 쓰지만 x^2 − a 를 법으로 (r − x)^{(p−1)/2} 을 구하므로 다른 절차이다."
  - ref: adiguzel-goktas-ozdemir-square-roots-in-finite-fields
    loc: "1.2절 Cipolla's Algorithm, Theorem 1.1, Algorithm 2 (p.4)"
    checked: original
    note: "출처 Theorem 1.1 이 (가)에 해당한다. 인쇄본에는 지수가 (t + w)^{p+1/2} 로, 증명의 끝에서 둘째 식이 t^2 − (t^2 − a^2) 로 적혀 있다. 지수는 (p + 1)/2 이고 뒤의 식의 a^2 은 a 여야 앞뒤의 식과 맞는다."
  - ref: stein-elementary-number-theory
    loc: "4.5절 Finding Square Roots, pp.87–88"
    checked: original
    note: "출처의 확률적 방법은 환 (Z/pZ)[x]/(x^2 − a) 에서 (1 + zα)^{(p−1)/2} 을 구하는 것으로, 붙이는 제곱근이 a 의 것이다. 이 항목은 이차비잉여 t^2 − a 의 제곱근을 붙이므로 나오는 환이 체이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$p$가 홀수인 [[prime-number|소수]]이고 $a$가 $p \nmid a$인 정수라 하자. [[quadratic-residue|이차잉여]]의 (5)에 의해 $p = 2m + 1$인 자연수 $m$이 하나 있다. 이차잉여와 이차비잉여는 그 항목의 뜻이고, 정수 $D$에 대한 환 $R_{p,D}$, 그 원소 $\xi$($\xi^2 = D$), 정수를 $R_{p,D}$의 원소로 읽는 약속은 [[quadratic-extension-ring-modulo-n|법 n의 정수에 제곱근을 붙인 환]]의 것이다. **치폴라 알고리즘**(Cipolla's algorithm)은 $x^2 \equiv a \pmod p$인 정수 $x$를 구하는 다음 절차이다.

1. (입력) $p$와 $a$를 받는다.
2. (판정) $a^m \not\equiv 1 \pmod p$이면 "해 없음"을 출력하고 멈춘다.
3. ($t$ 찾기) $t = 0, 1, 2, \dots$ 가운데 처음으로 $(t^2 - a)^m \equiv -1 \pmod p$인 것을 잡고 $D = t^2 - a$로 둔다.
4. (거듭제곱) 환 $R_{p,D}$에서 $(t + \xi)^{m+1} = x + y\xi$인 정수 $x$, $y$를 $0 \le x \le p - 1$, $0 \le y \le p - 1$이 되게 구한다.
5. (출력) $x$를 출력한다.

이 절차는 다음 성질을 가진다.

- (가) (답) $a$가 이차비잉여이면 "해 없음"을 출력한다. $a$가 이차잉여이면 4단계에서 $y = 0$이고 $x^2 \equiv a \pmod p$이다. 이때 제곱이 $a$와 합동인 정수는 정확히 $x$나 $-x$와 합동인 정수이다.
- (나) (쓸 수 있는 $t$의 개수) $a$가 이차잉여이면, $\{0, 1, \dots, p - 1\}$의 원소 $t$ 가운데 $t^2 - a$가 이차비잉여인 것은 정확히 $m$개이다. 따라서 3단계는 $t \le m + 1$에서 끝나고, $\{0, 1, \dots, p - 1\}$ 위의 [[uniform-distribution|균등 확률공간]]에서 고른 $t$를 쓸 수 있을 확률은 $\dfrac{m}{p} = \dfrac{1}{2} - \dfrac{1}{2p}$이다.
- (다) (곱셈의 횟수) $2^r \le m + 1 < 2^{r+1}$인 정수 $r \ge 1$을 잡고 4단계를 [[power-by-repeated-squaring-in-a-ring|반복 제곱]]으로 하면, $R_{p,D}$의 곱셈은 $2r$번을 넘지 않는다.
:::

:::english
Let $p$ be an odd prime and $a$ an integer with $p \nmid a$. By (5) of the entry on quadratic residues there is a natural number $m$ with $p = 2m + 1$. Quadratic residues and nonresidues are those of that entry; for an integer $D$, the ring $R_{p,D}$, its element $\xi$ (with $\xi^2 = D$) and the convention for reading integers as elements of $R_{p,D}$ are those of the entry on adjoining a square root to the integers modulo $n$. **Cipolla's algorithm** is the following procedure for finding an integer $x$ with $x^2 \equiv a \pmod p$.

1. (Input) Take $p$ and $a$.
2. (Test) If $a^m \not\equiv 1 \pmod p$, output "no solution" and stop.
3. (Finding $t$) Let $t$ be the first of $0, 1, 2, \dots$ with $(t^2 - a)^m \equiv -1 \pmod p$, and put $D = t^2 - a$.
4. (Power) In the ring $R_{p,D}$ find integers $x$, $y$ with $(t + \xi)^{m+1} = x + y\xi$, $0 \le x \le p - 1$ and $0 \le y \le p - 1$.
5. (Output) Output $x$.

The procedure has the following properties.

- (a) (Answer) If $a$ is a nonresidue, the output is "no solution". If $a$ is a residue, then in step 4 we have $y = 0$ and $x^2 \equiv a \pmod p$. In that case the integers whose square is congruent to $a$ are exactly those congruent to $x$ or $-x$.
- (b) (Number of usable $t$) If $a$ is a residue, then exactly $m$ elements $t$ of $\{0, 1, \dots, p - 1\}$ have $t^2 - a$ a quadratic nonresidue. Hence step 3 ends with some $t \le m + 1$, and in the uniform probability space on $\{0, 1, \dots, p - 1\}$ the probability that the chosen $t$ is usable is $\dfrac{m}{p} = \dfrac{1}{2} - \dfrac{1}{2p}$.
- (c) (Number of multiplications) If $r \ge 1$ is the integer with $2^r \le m + 1 < 2^{r+1}$ and step 4 is done by repeated squaring, then at most $2r$ multiplications in $R_{p,D}$ are used.
:::

## 직관

$t^2 - a$의 제곱근 $\xi$를 붙이면 $(t + \xi)(t - \xi) = t^2 - (t^2 - a) = a$입니다. $a$를 서로 켤레인 두 원소의 곱으로 쓴 것입니다. $t^2 - a$가 이차비잉여이면 $p$제곱이 바로 켤레이므로 $t - \xi = (t + \xi)^p$이고, $a = (t + \xi)^{p+1}$입니다. $p + 1 = 2(m + 1)$은 짝수이므로 $(t + \xi)^{m+1}$을 제곱하면 $a$가 됩니다.

답이 $\xi$를 품지 않는 것도 저절로 나옵니다. 체에서 제곱해 $a$가 되는 원소는 둘뿐인데, $a$가 이차잉여이면 정수에서 온 두 제곱근이 이미 그 둘을 차지합니다.

[[tonelli-shanks-algorithm|토넬리–섕크스 알고리즘]]은 $p - 1$에 $2$가 몇 번 들어 있는지에 따라 되풀이의 횟수가 달라집니다. 치폴라 알고리즘은 그 횟수와 상관없이 거듭제곱 한 번으로 끝나지만, 곱셈을 순서쌍 $(u, v)$로 적은 $R_{p,D}$에서 합니다. 두 절차 모두 3단계에서 이차비잉여를 하나 찾습니다.

## 왜 올바른가

"환의 ($n$)"은 [[quadratic-extension-ring-modulo-n|법 n의 정수에 제곱근을 붙인 환]]의 ($n$)입니다. [[euler-criterion|오일러 판정법]]의 (2)에 의해 $m$제곱이 $1$과 합동인 것은 이차잉여, $-1$과 합동인 것은 이차비잉여라는 뜻입니다. $p \mid t^2 - a$이면 $m$제곱은 $0$과 합동이므로 $-1$과 합동이 아닙니다.

**(나) 쓸 수 있는 $t$의 개수.** $a$가 이차잉여라 하고 $T = \{0, 1, \dots, p - 1\}$로 둡니다. $t^2 - y^2 \equiv a \pmod p$인 순서쌍 $(t, y) \in T \times T$의 개수를 두 가지로 셉니다.

첫째, 이런 쌍에 $t + y$를 $p$로 나눈 나머지 $w$를 대응시킵니다. $(t - y)(t + y) \equiv a$이고 $p \nmid a$이므로 $w \ne 0$입니다. 거꾸로 $1 \le w \le p - 1$이면 $ww' \equiv a$인 $w'$이 법 $p$로 하나뿐이고([[inverse-modulo-n|법 n에 대한 역원]]), $t + y \equiv w$, $t - y \equiv w'$은 $2t \equiv w + w'$, $2y \equiv w - w'$과 같습니다. $p$는 홀수이므로 이런 $(t, y) \in T \times T$는 정확히 하나입니다. 따라서 쌍은 $p - 1$개입니다.

둘째, $t$마다 $y^2 \equiv t^2 - a$인 $y \in T$의 개수를 셉니다. [[square-roots-modulo-p|법 p의 제곱근]]의 (2)에 의해 그 개수는 $p \mid t^2 - a$이면 $1$, $t^2 - a$가 이차잉여이면 $2$, 이차비잉여이면 $0$입니다. $p \mid t^2 - a$인 $t \in T$는 같은 (2)에 의해 $2$개입니다. $t^2 - a$가 이차잉여인 $t$의 개수를 $N$이라 하면 $2 + 2N = p - 1 = 2m$이고 $N = m - 1$입니다. 이차비잉여인 $t$의 개수는 $p - 2 - N = 2m + 1 - 2 - (m - 1) = m$입니다.

쓸 수 없는 $t \in T$는 $p - m = m + 1$개이므로, $0, 1, \dots, m + 1$ 가운데 쓸 수 있는 것이 있습니다($m \ge 1$이므로 $m + 1 \le p - 1$입니다). 확률은 균등 분포의 (2)에서 $\frac{m}{p}$이고 $2m = p - 1$입니다.

**(가) 답.** $a$가 이차비잉여이면 2단계에서 멈춥니다. $a$가 이차잉여이면 (나)에 의해 3단계의 $t$가 있고 $D = t^2 - a$는 이차비잉여입니다. $z = t + \xi$로 두면 환의 (6)에 의해 $R_{p,D}$는 체이고, 그 (i)과 환의 (3)에 의해
$$
\bigl(z^{m+1}\bigr)^2 = z^{p+1} = z\bar{z} = t^2 - D = a
$$
입니다. $b^2 \equiv a \pmod p$인 정수 $b$가 있으므로 환의 (6)의 (ii)에 의해 $z^{m+1} = b$이거나 $z^{m+1} = -b$입니다. 환의 (1)에 의해 $z^{m+1} = x + y\xi$에서 $y \equiv 0$이고 $x$는 $b$나 $-b$와 합동입니다. $0 \le y \le p - 1$이므로 $y = 0$이고, $x^2 \equiv b^2 \equiv a$입니다. 나머지 문장은 이차잉여의 (4)입니다.

**(다) 곱셈의 횟수.** $m + 1 \ge 2$이므로 $r \ge 1$입니다. $R_{p,D}$는 단위원을 갖는 가환환이므로 반복 제곱의 (나)를 지수 $m + 1$에 쓰면 됩니다.

## 예시와 반례

:::example[$p = 13$에서 $10$의 제곱근]
$m = 6$이고 $10^6 \equiv 1$이므로 해가 있습니다. $t = 0$, $1$이면 $t^2 - 10$은 $3 \equiv 4^2$, $4 = 2^2$과 합동이어서 쓸 수 없습니다. $t = 2$이면 $-6 \equiv 7$이고 $7^2 \equiv 10$, $7^3 \equiv 5$, $7^6 \equiv 25 \equiv -1$이므로 쓸 수 있습니다. $D = 7$로 보고 $z = 2 + \xi$의 $7$제곱을 구합니다. $7 = 4 + 2 + 1$입니다.
$$
\begin{aligned}
z^2 &= (4 + 7) + 4\xi = 11 + 4\xi, \\
z^3 &= (22 + 28) + 19\xi = 11 + 6\xi, \\
z^6 &= (121 + 252) + 132\xi = 9 + 2\xi, \\
z^7 &= (18 + 14) + 13\xi = 6
\end{aligned}
$$
이고 $6^2 = 36 \equiv 10$입니다. 토넬리–섕크스 알고리즘의 답 $7$은 $-6$과 합동입니다.
:::

:::counterexample[이차비잉여 $2$를 넣은 $p = 3$]
$p = 3$, $m = 1$, $a = 2$에서 2단계를 건너뛰고 $t = 1$을 씁니다. $D = 1 - 2 \equiv 2$는 이차비잉여입니다. $\xi^2 = 2$이므로
$$
(1 + \xi)^2 = 1 + 2 + 2\xi = 2\xi
$$
입니다. 이것을 제곱하면 $4 \cdot 2 = 8 \equiv 2$이므로 체 $R_{3,2}$에서는 $a$의 제곱근이 맞지만, $y = 2 \ne 0$이어서 정수의 해를 주지 않습니다.
:::

:::counterexample[$t^2 - a$가 이차잉여인 $t = 0$]
$p = 13$, $a = 10$에서 $t = 0$을 쓰면 $D \equiv 3$은 $4^2$과 합동입니다. $R_{13,3}$에서 $\xi^7 = (\xi^2)^3 \xi = 27\xi = \xi$이고 $\xi^2 = 3$은 $10$과 다릅니다. $D$가 이차잉여이면 $p$제곱이 켤레가 되지 않습니다.
:::

## 확인 질문

:::check[$p = 3$, $a = 1$이면 쓸 수 있는 $t$는 무엇이고 출력은 무엇입니까?]
$m = 1$이므로 (나)에 의해 하나뿐입니다. $t = 0$이면 $-1 \equiv 2$가 이차비잉여이므로 $t = 0$입니다. $D = -1$이고 $\xi^2 = -1 = 2$이므로 $x = 2$이고 $2^2 = 4 \equiv 1$입니다.
:::

:::check[$p = 101$이면 무작위로 고른 $t$를 쓸 수 있을 확률은 얼마입니까?]
$m = 50$이므로 (나)에 의해 $\frac{50}{101}$입니다. $a$가 어느 이차잉여이든 같습니다.
:::
