---
title: 토넬리–섕크스 알고리즘
title_en: The Tonelli–Shanks Algorithm
aliases: [토넬리–섕크스, 법 p 의 제곱근 구하기, Tonelli-Shanks algorithm, square roots modulo a prime]
kind: method
field: number-theory
msc: ["11Y16", "11A15", "11A07"]
level: undergrad
summary: 홀수인 소수 p 와 p 의 배수가 아닌 정수 a 에서 제곱이 a 와 합동인 정수를 구하는 절차이다. p − 1 을 2의 거듭제곱과 홀수로 나누어 적고, 이차비잉여 하나로 위수가 2의 거듭제곱인 수를 만들어 어긋난 인수를 한 자리씩 없앤다. p 를 4로 나눈 나머지가 3이면 되풀이가 필요 없다.
requires: [prime-number, prime-power-divisors, even-and-odd, division-theorem, congruence-modulo-n, congruence-arithmetic, residues-modulo-n, mathematical-induction, fermats-little-theorem, quadratic-residue, euler-criterion, square-roots-modulo-p, order-modulo-n, power-by-repeated-squaring-in-a-ring, sum-of-integers-and-squares, uniform-distribution]
sources:
  - ref: oi-wiki-primality-and-factoring
    loc: "二次剩余, Tonelli–Shanks 算法 소절 quad-residue.md:483–526"
    checked: original
    note: "출처는 p − 1 = m·2^n 으로 쓰고, r 이 이차비잉여일 때 g = r^m 의 위수가 2^n 임을 보인 뒤 a^m = g^e 인 짝수 e 를 이진 자리마다 하나씩 정한다(증명 489–514행, 자리를 정하는 방법 516–526행). 이 항목은 지수 e 를 쓰지 않고 x^2 과 ab 가 합동이라는 식을 지키며 b 의 위수를 줄이는 꼴로 적었다. 두 꼴은 같은 곱을 한다. 이 항목의 e 는 출처의 n 이다."
  - ref: adiguzel-goktas-ozdemir-square-roots-in-finite-fields
    loc: "1절 Square Roots Algorithms (p.2), 1.1절 Tonelli-Shanks Algorithm, Algorithm 1 (p.3)"
    checked: original
    note: "출처는 p 가 법 8로 1과 합동인 소수, 곧 e ≥ 3 인 경우에 절차를 적는다. 이 항목은 홀수인 모든 소수에서 적고, e = 1 이면 되풀이가 비어 있다. 1절의 첫머리(p.2)는 p ≡ 3 (mod 4) 일 때의 제곱근 a^{(p+1)/4} 을 적고, 이것이 (라)의 a^{l+1} 이다. 같은 쪽에 p 가 법 8로 5와 합동일 때의 식도 있다. 출처의 Algorithm 1 은 b ≡ z^r 인 r 을 찾아 a^{(m+1)/2} z^{−r/2} 을 내는 꼴이다. 이차비잉여를 무작위로 고를 때의 성공 확률을 출처는 'around 1/2', 'almost 1/2' 라고 적는데, (바)에 의해 1부터 p − 1 까지에서 균등하게 고르면 정확히 1/2 이다."
  - ref: stein-elementary-number-theory
    loc: "4.5절 Finding Square Roots, pp.86–88"
    checked: original
    note: "출처는 p 를 4로 나눈 나머지가 3일 때의 식(p.87)을 적고, 나머지가 1일 때는 다른 확률적 방법(pp.87–88)을 쓴다. (라)가 앞의 식과의 관계이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$p$가 홀수인 [[prime-number|소수]]이고 $a$가 $p \nmid a$인 정수라 하자. 이차잉여와 이차비잉여는 [[quadratic-residue|이차잉여]]의 뜻이고, 정수의 거듭제곱($0$제곱은 $1$)은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. $p - 1$은 짝수이므로 그 항목의 (5)에 의해 $p - 1 = 2^e m$인 자연수 $e$와 홀수인 자연수 $m$이 하나씩 정해진다. $m = 2l + 1$($l \ge 0$)이라 하고 $u = 2^{e-1} m$으로 두면 $p = 2u + 1$이다.

**토넬리–섕크스 알고리즘**(Tonelli–Shanks algorithm)은 $x^2 \equiv a \pmod p$인 정수 $x$를 구하는 다음 절차이다. 거듭제곱과 곱은 모두 $p$로 나눈 나머지로 바꾸어 계산한다.

1. (입력) $p$와 $a$를 받고 $e$, $m$, $l$, $u$를 구한다.
2. (판정) $a^u \not\equiv 1 \pmod p$이면 "해 없음"을 출력하고 멈춘다.
3. (이차비잉여) $z = 2, 3, \dots$ 가운데 처음으로 $z^u \not\equiv 1 \pmod p$인 것을 잡고, $g$를 $z^m$의 나머지로 둔다.
4. (시작) $x$를 $a^{l+1}$의 나머지로, $b$를 $a^m$의 나머지로 둔다.
5. (되풀이) $j = 1, 2, \dots, e - 1$에서 차례로 다음을 한다. $e = 1$이면 아무것도 하지 않는다.
   - $b^{2^{e-1-j}} \not\equiv 1 \pmod p$이면 $x$를 $x\,g^{2^{j-1}}$의 나머지로, $b$를 $b\,g^{2^j}$의 나머지로 바꾼다.
   - $b^{2^{e-1-j}} \equiv 1 \pmod p$이면 그대로 둔다.
6. (출력) $x$를 출력한다.

이 절차는 다음 성질을 가진다.

- (가) (지켜지는 식) 5단계에서 번호 $j$까지 마친 때($j = 0$은 시작한 때이고 $0 \le j \le e - 1$이다)
  $$
  x^2 \equiv ab, \quad b^{2^{e-1-j}} \equiv 1 \pmod p
  $$
  이다.
- (나) (답) $a$가 이차비잉여이면 "해 없음"을 출력한다. $a$가 이차잉여이면 $x^2 \equiv a \pmod p$인 $x$를 출력하고, 이때 제곱이 $a$와 합동인 정수는 정확히 $x$나 $-x$와 합동인 정수이다.
- (다) ($g$의 위수) 3단계의 $z$는 있고 $2 \le z \le p - 1$이다. $z$는 법 $p$의 이차비잉여이고 $\operatorname{ord}_p(g) = 2^e$이다. 여기서 $\operatorname{ord}_p$는 [[order-modulo-n|법 n에서의 위수]]의 것이다.
- (라) ($e = 1$일 때) $e = 1$인 것은 정확히 $p = 4l + 3$일 때이고, 이때 출력은 $a^{l+1}$의 나머지로서 [[square-roots-modulo-p|법 p의 제곱근]]의 (3)의 해와 합동이다.
- (마) (되풀이의 곱셈 횟수) 5단계에서 $b$를 거듭 제곱해 $b^{2^{e-1-j}}$을 구하고, $g^{2^j}$을 바로 앞의 $g^{2^{j-1}}$을 제곱해 구하면, 법 $p$의 곱셈을 하는 횟수의 $2$배는 $(e - 1)(e + 4)$ 이하이다.
- (바) (비잉여를 고를 확률) $\{1, \dots, p - 1\}$ 위의 [[uniform-distribution|균등 확률공간]]에서 고른 수가 이차비잉여일 확률은 정확히 $\dfrac{1}{2}$이다.
:::

:::english
Let $p$ be an odd prime and $a$ an integer with $p \nmid a$. Quadratic residues and nonresidues are those of the entry on quadratic residues, and integer powers (with zeroth power $1$) are those of the entry on prime powers and their divisors. Since $p - 1$ is even, (5) of that entry determines a natural number $e$ and an odd natural number $m$ with $p - 1 = 2^e m$. Write $m = 2l + 1$ with $l \ge 0$ and $u = 2^{e-1} m$, so that $p = 2u + 1$.

The **Tonelli–Shanks algorithm** is the following procedure for finding an integer $x$ with $x^2 \equiv a \pmod p$. All powers and products are computed as remainders on division by $p$.

1. (Input) Take $p$ and $a$, and find $e$, $m$, $l$, $u$.
2. (Test) If $a^u \not\equiv 1 \pmod p$, output "no solution" and stop.
3. (Nonresidue) Let $z$ be the first of $2, 3, \dots$ with $z^u \not\equiv 1 \pmod p$, and let $g$ be the remainder of $z^m$.
4. (Start) Let $x$ be the remainder of $a^{l+1}$ and $b$ the remainder of $a^m$.
5. (Repeat) For $j = 1, 2, \dots, e - 1$ in turn do the following. If $e = 1$, do nothing.
   - If $b^{2^{e-1-j}} \not\equiv 1 \pmod p$, replace $x$ by the remainder of $x\,g^{2^{j-1}}$ and $b$ by the remainder of $b\,g^{2^j}$.
   - If $b^{2^{e-1-j}} \equiv 1 \pmod p$, change nothing.
6. (Output) Output $x$.

The procedure has the following properties.

- (a) (Invariant) After the number $j$ of step 5 has been done ($j = 0$ is the start, and $0 \le j \le e - 1$),
  $$
  x^2 \equiv ab, \quad b^{2^{e-1-j}} \equiv 1 \pmod p.
  $$
- (b) (Answer) If $a$ is a nonresidue, the output is "no solution". If $a$ is a residue, the output is an $x$ with $x^2 \equiv a \pmod p$, and then the integers whose square is congruent to $a$ are exactly those congruent to $x$ or $-x$.
- (c) (Order of $g$) The $z$ of step 3 exists and $2 \le z \le p - 1$. It is a quadratic nonresidue modulo $p$, and $\operatorname{ord}_p(g) = 2^e$, where $\operatorname{ord}_p$ is that of the entry on the order modulo $n$.
- (d) (The case $e = 1$) We have $e = 1$ if and only if $p = 4l + 3$, and then the output is the remainder of $a^{l+1}$, congruent to the solution in (3) of the entry on square roots modulo $p$.
- (e) (Multiplications in the repetition) If in step 5 the power $b^{2^{e-1-j}}$ is found by repeatedly squaring $b$, and $g^{2^j}$ by squaring the preceding $g^{2^{j-1}}$, then twice the number of multiplications modulo $p$ is at most $(e - 1)(e + 4)$.
- (f) (Probability of finding a nonresidue) In the uniform probability space on $\{1, \dots, p - 1\}$, the probability that the chosen number is a quadratic nonresidue is exactly $\dfrac{1}{2}$.
:::

## 직관

$m$이 홀수이므로 $a^{l+1}$을 제곱하면 $a^{2l+2} = a \cdot a^m$입니다. 바라는 값 $a$에 인수 $b = a^m$이 하나 더 붙어 있습니다. $b \equiv 1$이면 바로 끝나고, 아니면 $b$를 없애야 합니다. $a$가 이차잉여이면 $b$를 $e - 1$번 제곱해 $1$이 됩니다. 곧 $b$의 위수는 $2$의 거듭제곱입니다.

$b$를 없애는 데 쓰는 것이 $g$입니다. $g$의 위수는 정확히 $2^e$이고, $g$를 $e - 1$번 제곱하면 $-1$입니다. $x$에 $g$의 어떤 거듭제곱을 곱하면 $b$에는 그 제곱이 곱해집니다. $b$를 되풀이해 제곱하다가 $1$이 되기 직전의 값은 $-1$이므로, 같은 자리에서 $-1$이 되는 $g$의 거듭제곱을 곱해 $-1$을 $1$로 바꿉니다. 그러면 $b$가 $1$이 되는 데 필요한 제곱의 횟수가 적어도 하나 줄어듭니다. 이 일을 $e - 1$번 하면 $b \equiv 1$이 됩니다.

$p$가 소수라는 가정은 "제곱해서 $1$인 수는 $1$과 $-1$뿐"이라는 데에 쓰입니다. 그래서 $1$이 아니면 $-1$이라고 말할 수 있습니다.

이 절차에서 $z$를 찾는 일은 $2$부터 차례로 시험하는 것입니다. 이차비잉여는 절반이나 되지만 어디에 처음 나타나는지는 이 항목에서 어림하지 않습니다. $z$를 무작위로 고르면 (바)에 의해 한 번에 찾을 확률이 정확히 절반입니다.

## 왜 올바른가

**(다) $g$의 위수.** [[quadratic-residue|이차잉여]]의 (6)의 (iii)에 의해 $\{1, \dots, p - 1\}$ 안에 이차비잉여가 있고, $1$은 이차잉여이므로 그것은 $2$ 이상입니다. $1 \le z \le p - 1$인 $z$가 이차비잉여인 것은 [[euler-criterion|오일러 판정법]]의 (1), (2)에 의해 $z^u \not\equiv 1$인 것과 같습니다. 따라서 3단계는 $p - 1$ 이하의 $z$에서 끝나고 그 $z$는 이차비잉여입니다. 이때 $g^{2^{e-1}} \equiv z^u \equiv -1$이고 $g^{2^e} \equiv z^{p-1} \equiv 1$입니다([[fermats-little-theorem|페르마의 소정리]]). 법 n에서의 위수의 (2)에 의해 $g$의 위수는 $2^e$의 약수이고 $2^{e-1}$의 약수는 아닙니다. 그러므로 소수의 거듭제곱과 그 약수의 (3), (2)에 의해 위수는 $2^e$입니다.

**(가) 지켜지는 식.** $j$에 대한 [[mathematical-induction|귀납법]]입니다. 2단계를 지났으므로 $a^u \equiv 1$입니다. 시작한 때 $x^2 \equiv a^{2l+2} = a \cdot a^m \equiv ab$이고 $b^{2^{e-1}} \equiv a^{2^{e-1}m} = a^u \equiv 1$입니다. $1 \le j \le e - 1$이고 $j - 1$에서 성립한다고 합시다. $c = b^{2^{e-1-j}}$로 두면 $c^2 = b^{2^{e-j}} \equiv 1$이므로 이차잉여의 (4)에 의해 $c \equiv 1$이거나 $c \equiv -1$입니다. $c \equiv 1$이면 바꾸는 것이 없고 두 식이 성립합니다. $c \equiv -1$이면 새 값 $x' \equiv x g^{2^{j-1}}$, $b' \equiv b g^{2^j}$에서
$$
(x')^2 \equiv x^2 g^{2^j} \equiv ab\,g^{2^j} \equiv ab'
$$
이고
$$
(b')^{2^{e-1-j}} \equiv c \cdot g^{2^{e-1}} \equiv (-1)(-1) = 1
$$
입니다. $2^j \cdot 2^{e-1-j} = 2^{e-1}$을 썼습니다.

**(나) 답.** 오일러 판정법의 (2)에 의해 $a$가 이차비잉여이면 $a^u \equiv -1$이고 $-1 \not\equiv 1$이므로 2단계에서 멈춥니다. $a$가 이차잉여이면 $a^u \equiv 1$이고, (가)를 $j = e - 1$에 쓰면 $b = b^{2^0} \equiv 1$이므로 $x^2 \equiv ab \equiv a$입니다. 나머지 문장은 이차잉여의 (4)입니다.

**(라) $e = 1$일 때.** $e = 1$이면 $p - 1 = 2m = 4l + 2$입니다. 거꾸로 $p = 4l + 3$이면 $p - 1 = 2(2l + 1)$이고 이런 쌍 $(e, m)$은 하나뿐이므로 $e = 1$입니다. 이때 5단계가 비어 있으므로 출력은 4단계의 $x$입니다.

**(마) 되풀이의 곱셈 횟수.** 번호 $j$에서 $b$를 $e - 1 - j$번 제곱하고, $g^{2^{j-1}}$을 한 번 제곱하고, $x$와 $b$를 바꾸는 데 많아야 두 번 곱합니다. 합해서 $e + 2 - j$번 이하입니다. $j = 1, \dots, e - 1$에서 더하면 $(e - 1)(e + 2)$에서 $1 + 2 + \cdots + (e - 1)$을 뺀 것이고, [[sum-of-integers-and-squares|1부터 n까지의 합과 제곱의 합]]의 (1)에 의해 뺀 수의 $2$배는 $(e - 1)e$입니다. 따라서 횟수의 $2$배는 $2(e - 1)(e + 2) - (e - 1)e = (e - 1)(e + 4)$ 이하입니다. $e = 1$이면 둘 다 $0$입니다.

**(바) 비잉여를 고를 확률.** 이차잉여의 (6)의 (iii)에 의해 이차비잉여는 $2u$개 가운데 $u$개입니다. 균등 분포의 (2)에 의해 확률은 $\frac{u}{2u} = \frac{1}{2}$입니다.

## 예시와 반례

:::example[$p = 41$에서 $5$의 제곱근]
$41 < 7^2$이고 $41$은 $2$, $3$, $4$, $5$, $6$으로 나누어떨어지지 않으므로 소수입니다. $40 = 2^3 \cdot 5$이므로 $e = 3$, $m = 5$, $l = 2$, $u = 20$입니다. $5^2 = 25$, $5^4 = 625 \equiv 10$, $5^5 \equiv 50 \equiv 9$, $5^{10} \equiv 81 \equiv -1$, $5^{20} \equiv 1$이므로 해가 있습니다.

$2^{10} = 1024 \equiv -1$에서 $2^{20} \equiv 1$이고, $3^4 = 81 \equiv -1$에서 $3^{20} \equiv (-1)^5 = -1$이므로 $z = 3$입니다. $g$는 $3^5 = 243$의 나머지 $38$입니다. $x = 5^3 = 125$의 나머지는 $2$이고 $b = 9$입니다.

- $j = 1$: $b^2 = 81 \equiv -1$이므로 바꿉니다. $x = 2 \cdot 38 \equiv 35$입니다. $g^2 \equiv (-3)^2 = 9$이므로 $b = 9 \cdot 9 \equiv 40$입니다.
- $j = 2$: $b = 40 \equiv -1$이므로 바꿉니다. $x = 35 \cdot 9 = 315 \equiv 28$이고, $g^4 \equiv 81 \equiv -1$이므로 $b \equiv 1$입니다.

출력은 $28$이고 $28^2 = 784 = 41 \cdot 19 + 5$입니다. 다른 해는 $41 - 28 = 13$입니다.
:::

:::example[$p = 13$에서 $10$의 제곱근]
$12 = 2^2 \cdot 3$이므로 $e = 2$, $m = 3$, $l = 1$, $u = 6$입니다. $10^2 \equiv 9$, $10^3 \equiv 12$, $10^6 \equiv 1$입니다. $2^6 = 64 \equiv 12$이므로 $z = 2$이고 $g = 8$입니다. $x = 9$, $b = 12$에서 시작합니다. $j = 1$에서 $b = 12 \not\equiv 1$이므로 $x = 9 \cdot 8 = 72 \equiv 7$로 바꿉니다. $7^2 = 49 \equiv 10$입니다.
:::

:::counterexample[되풀이를 빼면 틀리는 $p = 13$, $a = 10$]
$a^{l+1} = 10^2 \equiv 9$이고 $9^2 = 81 \equiv 3$입니다. $3 \not\equiv 10$이므로 4단계의 $x$는 해가 아닙니다. $e \ge 2$이면 $b = a^m$이 $1$이 아닐 수 있습니다. 4단계의 $x$가 언제나 해인 것은 $e = 1$일 때입니다.
:::

:::counterexample[법이 합성수 $15$일 때 $1$의 제곱근]
$4^2 = 16 \equiv 1 \pmod{15}$이지만 $4$는 $1$과도 $-1$과도 법 $15$로 합동이 아닙니다. (가)의 "$c \equiv 1$이거나 $c \equiv -1$"이 깨지므로 이 절차를 합성수인 법에 그대로 쓸 수 없습니다.
:::

## 확인 질문

:::check[$p = 17$이면 되풀이는 몇 번이고, (마)에 의해 곱셈은 몇 번 이하입니까?]
$16 = 2^4 \cdot 1$이므로 $e = 4$이고 되풀이는 $j = 1, 2, 3$의 세 번입니다. $(e - 1)(e + 4) = 24$이므로 곱셈은 $12$번 이하입니다.
:::

:::check[$a = 1$이면 출력은 무엇입니까?]
$1$입니다. $x$와 $b$의 처음 값이 모두 $1$이고, 되풀이에서 $b$의 거듭제곱이 늘 $1$이어서 바뀌지 않습니다. 다른 해는 $-1$입니다.
:::
