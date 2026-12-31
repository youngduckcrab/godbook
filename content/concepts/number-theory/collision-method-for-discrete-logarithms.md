---
title: 충돌로 이산로그 구하기
title_en: Computing Discrete Logarithms from Collisions
aliases: [이산로그의 폴라드 ρ 방법, 이산로그의 충돌 방법, 생일 문제로 이산로그 구하기, Pollard rho for discrete logarithms, collision method for discrete logarithms]
kind: theorem
field: number-theory
msc: ["11Y16", "94A60", "20K01"]
level: undergrad
summary: g 의 거듭제곱과 h 의 거듭제곱을 곱한 두 원소가 지수는 다른데 값이 같으면, 그 지수에서 밑이 g 인 h 의 이산로그를 일차 합동식으로 얻는다. 위수가 소수이고 지수를 고르게 고르면 생일 문제에 의해 위수의 제곱근 정도의 개수로 그런 충돌이 나올 확률의 아래 어림을 증명하고, 원소를 적어 두지 않는 걷는 꼴을 함께 다룬다.
requires: [prime-number, well-ordering-principle, division-theorem, greatest-common-divisor, congruence-modulo-n, linear-congruence-solution-count, residues-modulo-n, group, power-in-a-group, laws-of-exponents, order-of-an-element, cyclic-subgroup, order-of-cyclic-subgroup, group-of-units-modulo-n, discrete-logarithm-problem, number-of-functions, uniform-distribution, birthday-problem, eventually-periodic-iteration, laws-of-exponential-function, exponential-function, mathematical-induction]
proof: full
sources:
  - ref: smith-pre-and-post-quantum-diffie-hellman
    loc: "2절 Abstract groups and discrete logarithms, p. 4; 11절 Vectorization and parallelization, pp. 19–20, Algorithm 9 (p. 19)"
    checked: original
    note: "출처는 이산로그 문제를 군의 위수의 제곱근 정도의 연산으로 풀 수 있고 폴라드의 ρ 알고리즘은 적어 두는 양을 상수로 줄인다고 문장으로 적는다. 11절은 아기 걸음 거인 걸음을 Algorithm 9 로 적는데, 이것은 표를 만들어 찾는 다른 방법이다. 폴라드의 방법은 군의 원소를 곱하는 옮기기만으로 걸음을 계산할 수 있다고 말로 설명한다(p. 19–20). (3)의 걸음은 옮기기 둘과 제곱으로 되어 있다. 이 항목의 확률은 지수를 서로 독립으로 고르게 고를 때의 것이고, 걷는 꼴 (3)에서는 옳다는 것과 걸음의 위 어림만 진술한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$G$가 연산을 곱셈으로 쓰는 유한 [[group|아벨군]]이고 $g \in G$이며 $N = \operatorname{ord}(g)$를 $g$의 [[order-of-an-element|위수]]라 하자. $\langle g \rangle$는 [[cyclic-subgroup|순환 부분군]]이고, $h \in \langle g \rangle$이며, $x$는 $h = g^x$인 정수라 하자. 정수 $a$, $b$에 대하여 $g^a h^b$는 [[power-in-a-group|군의 거듭제곱]]의 곱이다. $\exp$는 [[exponential-function|지수함수]]이다.

1. (충돌에서 얻는 합동식) $a$, $b$, $a'$, $b'$이 정수라 하자. $g^a h^b = g^{a'} h^{b'}$인 것은 정확히
   $$
   (b - b')\, x \equiv a' - a \pmod N
   $$
   일 때이다. 이때 $d = \gcd(b - b', N)$이라 하면 $0 \le y \le N - 1$이고 $(b - b')\, y \equiv a' - a \pmod N$인 정수 $y$는 정확히 $d$개이고, 그 가운데 정확히 하나가 $g^y = h$를 만족한다. 특히 $N$이 소수이고 $b \not\equiv b' \pmod N$이면 $d = 1$이고 그 합동식의 해가 곧 $h$의 이산로그이다.
2. (고르게 고른 지수) $N$이 소수이고 $q$가 자연수라 하자. $R = \{0, 1, \dots, N - 1\}$로 두고, $R \times R$의 원소의 길이 $q$인 열
   $$
   \bigl((a_1, b_1), \dots, (a_q, b_q)\bigr)
   $$
   전체의 집합 위의 [[uniform-distribution|균등 확률공간]]을 생각한다. $z_i = g^{a_i} h^{b_i}$라 하자. $z_i = z_j$이고 $b_i \ne b_j$인 $i < j$가 있을 확률은
   $$
   \begin{aligned}
   &\Bigl(1 - \exp\Bigl(-\frac{q(q - 1)}{2N}\Bigr)\Bigr) \\
   &\quad \cdot \Bigl(1 - \frac{1}{N}\Bigr)
   \end{aligned}
   $$
   이상이다.
3. (걷는 꼴) $\kappa : \langle g \rangle \to \{0, 1, 2\}$가 함수라 하자. $z \in \langle g \rangle$와 정수 $a$, $b$에 대하여 $F(z, a, b)$를 다음과 같이 정한다.

   | $\kappa(z)$ | $F(z, a, b)$ |
   |---|---|
   | $0$ | $(z^2,\ 2a,\ 2b)$ |
   | $1$ | $(zg,\ a + 1,\ b)$ |
   | $2$ | $(zh,\ a,\ b + 1)$ |

   정수 $a_0$, $b_0$을 정해 $z_0 = g^{a_0} h^{b_0}$으로 두고 $i \ge 0$에서 $(z_{i+1}, a_{i+1}, b_{i+1}) = F(z_i, a_i, b_i)$로 정하자. 그러면 $0$ 이상인 모든 정수 $i$에서 $z_i = g^{a_i} h^{b_i}$이다. $i = 1, 2, 3, \dots$에서 차례로 $z_i$와 $z_{2i}$를 견주면 $1 \le i \le N$인 어떤 $i$에서 처음으로 $z_i = z_{2i}$가 되고, 그때까지 $F$의 값을 많아야 $3N$번 구한다. 그 $i$에서 (1)에 의해
   $$
   (b_i - b_{2i})\, x \equiv a_{2i} - a_i \pmod N
   $$
   이다. $N$이 소수이고 $b_i \not\equiv b_{2i} \pmod N$이면 이것으로 이산로그가 정해진다. $b_i \equiv b_{2i} \pmod N$이면 이 합동식은 모든 정수가 만족하므로 아무것도 알려 주지 않는다.
:::

:::english
Let $G$ be a finite abelian group written multiplicatively, let $g \in G$ and put $N = \operatorname{ord}(g)$. Let $h \in \langle g \rangle$ and let $x$ be an integer with $h = g^x$. Here $\exp$ is the exponential function.

1. (The congruence obtained from a collision) Let $a$, $b$, $a'$, $b'$ be integers. Then $g^a h^b = g^{a'} h^{b'}$ exactly when
   $$
   (b - b')\, x \equiv a' - a \pmod N.
   $$
   In that case, if $d = \gcd(b - b', N)$, there are exactly $d$ integers $y$ with $0 \le y \le N - 1$ and $(b - b')\, y \equiv a' - a \pmod N$, and exactly one of them satisfies $g^y = h$. In particular, if $N$ is prime and $b \not\equiv b' \pmod N$, then $d = 1$ and the solution of the congruence is the discrete logarithm of $h$.
2. (Uniformly chosen exponents) Let $N$ be prime and let $q$ be a natural number. Put $R = \{0, 1, \dots, N - 1\}$ and consider the uniform probability space on the set of all sequences
   $$
   \bigl((a_1, b_1), \dots, (a_q, b_q)\bigr)
   $$
   of length $q$ of elements of $R \times R$. Let $z_i = g^{a_i} h^{b_i}$. The probability that there are $i < j$ with $z_i = z_j$ and $b_i \ne b_j$ is at least
   $$
   \begin{aligned}
   &\Bigl(1 - \exp\Bigl(-\frac{q(q - 1)}{2N}\Bigr)\Bigr) \\
   &\quad \cdot \Bigl(1 - \frac{1}{N}\Bigr).
   \end{aligned}
   $$
3. (The walking form) Let $\kappa : \langle g \rangle \to \{0, 1, 2\}$ be a function. For $z \in \langle g \rangle$ and integers $a$, $b$ define $F(z, a, b)$ as follows.

   | $\kappa(z)$ | $F(z, a, b)$ |
   |---|---|
   | $0$ | $(z^2,\ 2a,\ 2b)$ |
   | $1$ | $(zg,\ a + 1,\ b)$ |
   | $2$ | $(zh,\ a,\ b + 1)$ |

   Fix integers $a_0$, $b_0$, put $z_0 = g^{a_0} h^{b_0}$, and for $i \ge 0$ let $(z_{i+1}, a_{i+1}, b_{i+1}) = F(z_i, a_i, b_i)$. Then $z_i = g^{a_i} h^{b_i}$ for all integers $i \ge 0$. If $z_i$ and $z_{2i}$ are compared for $i = 1, 2, 3, \dots$ in turn, then $z_i = z_{2i}$ happens for the first time at some $i$ with $1 \le i \le N$, and up to that point at most $3N$ values of $F$ are computed. For that $i$, by (1),
   $$
   (b_i - b_{2i})\, x \equiv a_{2i} - a_i \pmod N.
   $$
   If $N$ is prime and $b_i \not\equiv b_{2i} \pmod N$, this determines the discrete logarithm. If $b_i \equiv b_{2i} \pmod N$, every integer satisfies this congruence, so it gives no information.
:::

## 직관

같은 장소에 이르는 두 가지 길 안내를 얻었다고 합시다. 한 안내는 "$g$로 $a$걸음, $h$로 $b$걸음", 다른 안내는 "$g$로 $a'$걸음, $h$로 $b'$걸음"입니다. $h$로 한 걸음이 $g$로 $x$걸음과 같으므로, 두 안내를 $g$의 걸음으로 바꾸면 $a + bx$와 $a' + b'x$가 원을 한 바퀴 도는 $N$걸음을 빼고 같습니다. $h$를 쓴 횟수가 다르기만 하면 여기서 $x$에 관한 정보가 나옵니다. (1)이 이 계산입니다.

그런 두 안내를 만나는 데 얼마나 걸리는지는 [[birthday-problem|생일 문제]]가 알려 줍니다. 지수를 고르게 고르면 도착하는 곳 $z_i$도 $\langle g \rangle$ 위에서 고르고, $N$개의 자리에 $q$명이 앉을 때 겹치는 자리가 생길 확률이 (2)의 첫 인수로 아래에서 어림됩니다. $q(q - 1) \ge 2N$이면 첫 인수는 $1 - \exp(-1)$ 이상입니다. 도착하는 곳이 같다는 사실은 $b_i$에 대해 아무것도 말해 주지 않으므로, $b_i$와 $b_j$가 우연히 같을 확률은 $1/N$일 뿐입니다. 이것이 둘째 인수입니다.

(2)의 방법은 $z_1, \dots, z_q$를 모두 적어 두고 견주어야 합니다. (3)은 다음 자리가 지금 자리만으로 정해지게 걸어서, 토끼와 거북이처럼 두 자리만 기억하면서 겹치는 곳을 찾습니다. 지수 $a_i$, $b_i$를 함께 고쳐 나가므로 멈춘 자리에서 바로 (1)을 쓸 수 있습니다. (3)이 말하는 것은 언젠가 멈춘다는 것과 멈춘 자리의 합동식이 옳다는 것입니다. 정해 놓은 $\kappa$에서 얼마나 일찍 멈추는지는 말하지 않습니다. [[baby-step-giant-step|아기걸음–거인걸음]]은 확률 없이 답을 주는 대신 원소를 많이 적어 둡니다. 정수를 인수분해하는 [[pollard-rho-method|폴라드의 ρ 방법]]도 같은 걸음으로 충돌을 찾지만, 거기서는 충돌이 최대공약수를 거쳐 인수를 줍니다.

## 증명

:::idea
$g^a h^b = g^{a + bx}$이므로 두 원소가 같다는 것은 지수가 법 $N$으로 합동이라는 것이다. (2)에서는 $(a, b)$를 $(z, b)$로 바꾸는 대응이 전단사라는 것을 써서 $z$들과 $b$들을 따로 센다.
:::

:::hint
$b$를 고정하고 $a$를 $0$부터 $N - 1$까지 바꾸면 $g^a h^b$는 어떤 원소들을 지나는가?
:::

:::hint
$z_1, \dots, z_q$가 정해졌고 그 가운데 $z_i = z_j$인 자리 $(i, j)$를 하나 정해 두었을 때, $b_i \ne b_j$인 $(b_1, \dots, b_q)$는 전체의 얼마인가?
:::

:::proof
**(1)** [[laws-of-exponents|지수법칙]]의 (1), (2)에 의해 $g^a h^b = g^a (g^x)^b = g^{a + bx}$이고, 마찬가지로 $g^{a'} h^{b'} = g^{a' + b'x}$이다. 원소의 위수의 (3)에 의해 두 원소가 같은 것은 정확히 $a + bx \equiv a' + b'x \pmod N$일 때이고, 이것은 정확히 $(b - b')x \equiv a' - a \pmod N$일 때이다.

이때 $x$는 $y$에 대한 합동식 $(b - b')y \equiv a' - a \pmod N$의 해이므로, [[linear-congruence-solution-count|일차 합동식의 해의 개수]]의 (1)과 (4)에 의해 $0$ 이상 $N - 1$ 이하인 해는 정확히 $d$개이다. $x$를 $N$으로 나눈 나머지는 그 가운데 하나이고 $g^y = h$를 만족한다. $0$ 이상 $N - 1$ 이하인 $y$에서 $g^y = h$인 것은 [[discrete-logarithm-problem|이산로그 문제]]의 (2)에 의해 하나뿐이다. $N$이 소수이고 $b \not\equiv b'$이면 $N \nmid b - b'$이고, $d$는 소수 $N$의 양의 약수이면서 $N$이 아니므로 $d = 1$이다.

**(2)** $b \in R$를 고정하면, $a \in R$에서 $a + bx$를 $N$으로 나눈 나머지는 서로 다르다. $a + bx \equiv a' + bx$이면 $a \equiv a' \pmod N$이고 [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 $a = a'$이기 때문이다. 따라서 $a$에 $g^a h^b$를 대응시키는 함수 $R \to \langle g \rangle$는 단사이고, [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 두 집합의 원소가 모두 $N$개이므로 전단사이다. 그러므로 $(a, b)$에 $(g^a h^b, b)$를 대응시키는 함수 $R \times R \to \langle g \rangle \times R$는 전단사이고, 항마다 이것을 쓰면 주어진 확률공간의 원소는
$$
\bigl((z_1, \dots, z_q),\ (b_1, \dots, b_q)\bigr)
$$
와 일대일로 대응한다. 여기서 $(z_1, \dots, z_q)$는 $\langle g \rangle$의 원소의 길이 $q$인 열 전체를, $(b_1, \dots, b_q)$는 $R$의 원소의 길이 $q$인 열 전체를 서로 상관없이 지난다. 전체 개수는 $N^q \cdot N^q$이다([[birthday-problem|생일 문제]]의 (1)).

값이 모두 다르지는 않은 $(z_1, \dots, z_q)$의 개수를 $c$라 하자. 그런 열마다 $z_i = z_j$인 $i < j$ 가운데 $j$가 가장 작고, 그 $j$에서 $i$가 가장 작은 것을 $(i, j)$로 정한다. $b_i \ne b_j$인 $(b_1, \dots, b_q)$는 $j$번째를 뺀 항을 아무렇게나 정하고 $b_j$를 $b_i$가 아닌 $N - 1$개 가운데서 정하는 것이므로 $N^{q-1}(N - 1)$개이다. 따라서 진술의 사건에 속하는 원소는 $c\, N^{q-1}(N - 1)$개 이상이고, 확률은
$$
\frac{c}{N^q} \cdot \Bigl(1 - \frac{1}{N}\Bigr)
$$
이상이다.

생일 문제의 (2)의 기호로 $c/N^q = 1 - p_q$이다. $p_q \le \exp(-q(q - 1)/(2N))$을 보이면 된다. $q > N$이면 $p_q = 0$이므로 성립한다. $q \le N$이라 하자. $k \le N$인 자연수 $k$에 대한 귀납법으로 $p_k \le \exp(-k(k - 1)/(2N))$을 보인다. $k = 1$이면 양쪽이 $1$이다. $k + 1 \le N$이고 $k$에서 성립하면, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $0 \le 1 - k/N \le \exp(-k/N)$이므로 생일 문제의 (2)의 (ii)와 덧셈 법칙의 (1)에 의해
$$
\begin{aligned}
p_{k+1} &= p_k \Bigl(1 - \frac{k}{N}\Bigr) \\
&\le \exp\Bigl(-\frac{k(k - 1)}{2N} - \frac{k}{N}\Bigr) \\
&= \exp\Bigl(-\frac{(k + 1)k}{2N}\Bigr)
\end{aligned}
$$
이다.

**(3)** $z_i = g^{a_i} h^{b_i}$를 $i$에 대한 귀납법으로 보인다. $i = 0$에서는 정한 그대로이다. $i$에서 성립한다고 하자. $\langle g \rangle$는 아벨군이므로 지수법칙의 (4)와 (2)에 의해 $z_i^2 = g^{2a_i} h^{2b_i}$이고, $z_i g = g^{a_i + 1} h^{b_i}$, $z_i h = g^{a_i} h^{b_i + 1}$이다. $\kappa(z_i)$의 세 경우에 $F$를 정한 것과 맞으므로 $i + 1$에서도 성립한다.

$F$의 첫 성분은 $z$만으로 정해진다. 그것을 $f(z)$라 하면 $f : \langle g \rangle \to \langle g \rangle$이고 $z_0, z_1, \dots$는 $z_0$에서 $f$를 되풀이한 수열이다. $\langle g \rangle$의 원소는 $N$개이므로 [[eventually-periodic-iteration|유한집합에서 함수를 되풀이한 수열]]의 (3), (4)에 의해 $z_i = z_{2i}$인 가장 작은 자연수 $i$가 있고 $i \le N$이며, 그때까지 $F$의 값을 $3i$번 구한다. (1)을 $(a, b) = (a_i, b_i)$, $(a', b') = (a_{2i}, b_{2i})$에 쓰면 진술의 합동식을 얻고, $N$이 소수이고 $b_i \not\equiv b_{2i}$일 때의 결론도 (1)이다. $b_i \equiv b_{2i} \pmod N$이면 $0 \equiv a_{2i} - a_i$이므로 모든 정수 $y$가 $(b_i - b_{2i})y \equiv a_{2i} - a_i \pmod N$을 만족한다.
:::

## 예시와 반례

:::example[법 $59$에서 걷기]
$U(59)$([[group-of-units-modulo-n|법 n의 단원군]])에서 $g = [4]$의 위수는 $29$입니다. 원소의 개수가 $58 = 2 \cdot 29$이고 $4 = 2^2$이므로 $4^{29} \equiv 2^{58} \equiv 1$이고, $29$가 소수이며 $4 \not\equiv 1$이기 때문입니다. $h = [49]$의 이산로그를 구합니다. $1 \le z \le 58$인 $z$로 나타낸 원소에서 $\kappa$를 $z$를 $3$으로 나눈 나머지로 정하고 $(a_0, b_0) = (1, 0)$에서 시작합니다. 지수는 법 $29$로 줄여 적습니다.

| $i$ | $z_i$ | $a_i$ | $b_i$ |
|---|---|---|---|
| $0$ | $4$ | $1$ | $0$ |
| $1$ | $16$ | $2$ | $0$ |
| $2$ | $5$ | $3$ | $0$ |
| $3$ | $9$ | $3$ | $1$ |
| $4$ | $22$ | $6$ | $2$ |
| $5$ | $29$ | $7$ | $2$ |
| $6$ | $5$ | $7$ | $3$ |
| $7$ | $9$ | $7$ | $4$ |
| $8$ | $22$ | $14$ | $8$ |

$z_1 \ne z_2$, $z_2 \ne z_4$, $z_3 \ne z_6$이고 $z_4 = z_8$입니다. $(2 - 8)x \equiv 14 - 6$, 곧 $-6x \equiv 8 \pmod{29}$입니다. $-6 \cdot 18 = -108 = 8 - 4 \cdot 29$이므로 $x \equiv 18$이고, 실제로 $4^{18} \equiv 49 \pmod{59}$입니다.
:::

:::counterexample[위수가 합성수일 때 남는 여러 후보]
$U(37)$에서 $g = [2]$의 위수는 $36$입니다. $h = [2]^5 = [32]$일 때 $h^6 = g^{30}$이라는 충돌, 곧 $(a, b) = (0, 6)$과 $(a', b') = (30, 0)$을 얻었다고 합시다. $6x \equiv 30 \pmod{36}$의 해는 $0$ 이상 $35$ 이하에서 $5$, $11$, $17$, $23$, $29$, $35$의 여섯 개이고 이산로그는 그 가운데 $5$뿐입니다. (1)에서 $d = 6$인 경우입니다. 이때는 후보마다 $g^y$를 구해 견주어야 합니다.
:::

:::counterexample[$h$를 쓰지 않은 충돌]
$(a, b) = (0, 0)$과 $(a', b') = (N, 0)$은 언제나 $g^0 = g^N$이라는 충돌을 주지만 $b = b'$입니다. 합동식은 $0 \cdot x \equiv N \equiv 0$이므로 $x$에 대해 아무것도 말하지 않습니다.
:::

## 확인 질문

:::check[$q = 1$이면 (2)는 무엇을 말합니까? $q > N$이면 어떻습니까?]
$q = 1$이면 $q(q - 1) = 0$이고 $\exp(0) = 1$이므로 아래 어림은 $0$입니다. 원소가 하나뿐이니 충돌도 없습니다. $q > N$이면 $z_i = z_j$인 $i < j$는 반드시 있지만 $b_i \ne b_j$인 것이 반드시 있지는 않습니다. 모든 $(a_i, b_i)$가 같을 수도 있기 때문입니다.
:::

:::check[$h = e_G$, 곧 $x \equiv 0$이면 $(3, 5)$와 $(3, 7)$은 어떤 합동식을 줍니까? $N$은 홀수인 소수라고 합시다.]
$g^3 h^5 = g^3 = g^3 h^7$이므로 충돌이고 $(5 - 7)x \equiv 0$, 곧 $-2x \equiv 0 \pmod N$입니다. $N$은 홀수인 소수이므로 $\gcd(-2, N) = 1$이고 $x \equiv 0$입니다. 이산로그 $0$이 나옵니다.
:::
