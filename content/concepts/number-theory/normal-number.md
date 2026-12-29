---
title: 정규수
title_en: Normal Numbers
aliases: [b진 정규, 단순 정규, 절대 정규수, b진 숫자, normal number, absolutely normal number, simply normal, normal in base b, base-b digits]
kind: definition
field: number-theory
msc: ["11K16"]
level: undergrad
summary: 2 이상인 정수 b 에 대하여, 실수의 b진 숫자에서 길이 l 인 낱말이 모두 1/bˡ 의 비율로 나타나면 b진 정규라 하고, 모든 b 에서 그러면 정규수라 한다. b진 정규인 것은 bⁿx 가 법 1로 등분포인 것과 같다. 유리수는 어느 b 에서도 정규가 아니고, 정수를 더해도 정규인지는 바뀌지 않는다.
requires: [even-and-odd, prime-number, well-ordering-principle, division-theorem, mathematical-induction, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, injective-surjective-bijective, sum-over-a-finite-set, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, bernoulli-inequality, archimedean-property, rational-and-irrational-numbers, rational-numbers-field, finite-sum-of-reals, linearity-and-order-of-finite-sums, sequence, limit-of-sequence, limit-is-unique, limit-of-sum-and-product, squeeze-lemma, floor-function, equidistributed-sequence]
sources:
  - ref: aistleitner-berkes-tichy-lacunary-sequences
    loc: 6절 Normality and pseudorandomness, pp.20–21
    checked: original
    note: "20쪽은 정규성이 처음에 숫자 토막의 개수로 정의되었다고 적고, x 가 b진 정규인 것이 수열 {bⁿx}(n ≥ 1)의 등분포와 같다는 것을 증명 없이 진술한다. 이것이 (2)이다. '역사와 맥락'의 보렐, 챔퍼나운에 관한 문장은 20쪽, 원주율과 e 와 2의 제곱근에 관한 문장은 21쪽을 따른다."
  - ref: jin-continued-fraction-of-almost-all-numbers
    loc: 1.1절 Decimal expansions and normal numbers, pp.1–2
    checked: original
    note: "숫자 k개로 된 유한 열이 모두 빈도 1/10ᵏ 으로 나타나는 수를 10진 정규라 하고 다른 밑 b ≥ 2 에서도 같게 정한다. 이 항목의 b진 정규와 같은 뜻이다. '역사와 맥락'에서 자연스러운 무리수의 숫자에 관한 문장은 2쪽을 따른다."
  - ref: planetmath-dynamical-systems
    loc: "normal number, 11K16-NormalNumber.tex:53–108"
    checked: original
    note: "단순 정규(53–59행), b진 정규(84–88행), 절대 정규(101행)를 정의한다. 이 항목의 '정규수'가 출처의 absolutely normal 이고, 출처도 absolutely 를 떼고 부르는 저자가 있다고 적는다. 출처는 처음 n개의 숫자 안에 통째로 들어 있는 낱말을 세고, 이 항목은 n번째 이하의 자리에서 시작하는 낱말을 센다. 길이가 l 이면 두 개수의 차는 l − 1 이하이므로 비율의 극한은 같다. 또 출처는 정수부분의 숫자까지 세지만 유한 개라 극한이 같다. 59행은 숫자가 되풀이되는 5진 소수 0.12340 12340… 을 단순 정규인 수의 예로 들고, 98행은 정규인 수가 무리수라고 적는다. (5)는 앞의 예와, (3)은 뒤의 말과 같은 발상이다. 92–96행은 챔퍼나운의 수를 10진 정규인 예로 들고, 64행은 원주율, e, ln 2 가 단순 정규인지 알려지지 않았다고, 108행은 이 수들이 절대 정규이리라는 추측이 있다고 적는다."
  - ref: kocsard-ergodic-theory
    loc: "1.2.4소절 Normal numbers (p.7)"
    checked: original
    note: "출처는 b진 숫자 하나하나의 비율이 1/b 로 가는 것만으로 b-normal 을 정의하고, 모든 b ≥ 2 에서 그런 수를 normal 이라 한다. 출처의 b-normal 은 이 항목의 b진 단순 정규에 해당한다. (5)의 1/3 은 b = 2 에서 두 뜻이 다르다는 것을 보여 준다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 D (pp.238–239)"
    checked: original
    note: "낱말마다 비율이 b 의 −l 제곱(l 은 낱말의 길이)으로 가는 것으로 b진 정규(Borel normal)를 정의한다. 이 항목과 같은 뜻이다. 238쪽은 챔퍼나운의 수와, 소수를 이어 붙인 수가 10진 정규라고 적고 앞의 것의 증명은 연습문제로 둔다. 각주 473 은 유리수가 정규가 아니라고 적으며 (3)에 해당한다. 239쪽은 원주율이 정규라는 것은 추측일 뿐이라고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것, 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것, 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것, 극한은 [[limit-of-sequence]], [[limit-is-unique]]의 것, 법 $1$로 등분포는 [[equidistributed-sequence|법 1로 등분포인 수열]]의 것이다. $b$는 $2$ 이상인 정수, $x$는 실수이다.

**숫자.** $0$ 이상인 정수 $k$와 자연수 $n$에 대하여
$$
\begin{aligned}
t_k &= b^k x - \lfloor b^k x \rfloor, \\
d_n &= \lfloor b^n x \rfloor - b \lfloor b^{n-1} x \rfloor
\end{aligned}
$$
로 둔다. $0 \le t_k < 1$이고 $d_n \in \{0, 1, \dots, b-1\}$이다(아래 증명). $d_n$을 $x$의 $n$번째 **$b$진 숫자**(base-$b$ digit)라 한다. $b$와 $x$를 밝혀야 하면 "$x$의 $b$진 숫자 $d_n$"처럼 말한다.

**낱말.** 자연수 $l$에 대하여 $\{0, 1, \dots, b-1\}$의 원소를 $l$개 늘어놓은 유한 열 $u = u_1 u_2 \cdots u_l$을 길이 $l$인 $b$진 **낱말**(word)이라 한다. 여기서 $u_1 u_2 \cdots u_l$은 곱이 아니다. 자연수 $N$에 대하여
$$
\begin{aligned}
&\operatorname{occ}(N; u) \\
&\quad = |\{n \in \mathbb{N} : n \le N, \\
&\qquad d_{n+j-1} = u_j\ (1 \le j \le l)\}|
\end{aligned}
$$
로 둔다. $u$가 시작하는 자리 가운데 $N$ 이하인 것의 개수이다.

**정의.** $x$가 **$b$진 정규**(normal in base $b$)라는 것은 정확히 모든 자연수 $l$과 길이 $l$인 모든 $b$진 낱말 $u$에 대하여
$$
\lim_{N \to \infty} \frac{\operatorname{occ}(N; u)}{N} = \frac{1}{b^l}
$$
일 때이다. $x$가 **$b$진 단순 정규**(simply normal in base $b$)라는 것은 정확히 길이 $1$인 모든 $b$진 낱말 $u$에 대하여 이 식이 $l = 1$로 성립할 때이다. $x$가 **정규수**(normal number)라는 것은 정확히 $2$ 이상인 모든 정수 $b$에 대하여 $x$가 $b$진 정규일 때이다.

다음이 성립한다.

1. (숫자와 구간)
   - (i) 모든 자연수 $n$에서 $d_n = \lfloor b\,t_{n-1} \rfloor$이고 $t_n = b\,t_{n-1} - d_n$이다.
   - (ii) 모든 자연수 $n$에서
     $$
     x - \lfloor x \rfloor = \sum_{j=1}^{n} \frac{d_j}{b^j} + \frac{t_n}{b^n}
     $$
     이다. $K$보다 큰 모든 자연수 $n$에서 $d_n = b - 1$인 자연수 $K$는 없다.
   - (iii) 길이 $l$인 낱말 $u$에 대하여 $m(u) = \sum_{j=1}^{l} u_j b^{l-j}$으로 두자. $u$에 $m(u)$를 대응시키는 함수는 길이 $l$인 $b$진 낱말 전체의 집합에서 $\{0, 1, \dots, b^l - 1\}$로의 전단사이다. $0$ 이상인 정수 $k$에 대하여, $1 \le j \le l$인 모든 $j$에서 $d_{k+j} = u_j$인 것은 정확히
     $$
     \frac{m(u)}{b^l} \le t_k < \frac{m(u) + 1}{b^l}
     $$
     일 때이다.
2. (등분포로 쓰기) $x$가 $b$진 정규인 것은 정확히 $n$번째 항이 $b^n x$인 수열이 법 $1$로 등분포일 때이다.
3. (유리수) $x$가 유리수이면 $2$ 이상인 어느 정수 $b$에 대해서도 $x$는 $b$진 정규가 아니다. 따라서 어떤 $b$에서 $b$진 정규인 실수는 무리수이고, 정규수는 무리수이다.
4. (정수를 더하기) $m$이 정수이면 모든 자연수 $n$에서 $x + m$의 $n$번째 $b$진 숫자는 $x$의 것과 같다. 따라서 $x + m$이 $b$진 정규인 것은 정확히 $x$가 $b$진 정규일 때이고, $x + m$이 정규수인 것은 정확히 $x$가 정규수일 때이다.
5. (숫자의 비율만으로는 모자란다) $\dfrac{1}{3}$의 $2$진 숫자 $d_n$은 $n$이 홀수이면 $0$, 짝수이면 $1$이다. $\dfrac{1}{3}$은 $2$진 단순 정규이지만 $2$진 정규가 아니다.
:::

:::english
The floor $\lfloor x \rfloor$ is that of the floor function, the number of elements $|A|$ is that of the uniqueness of the number of elements, finite sums are finite sums of reals, limits are limits of sequences, and equidistribution modulo $1$ is that of sequences equidistributed modulo $1$. Let $b$ be an integer with $b \ge 2$ and let $x$ be a real number.

**Digits.** For an integer $k \ge 0$ and a natural number $n$ put
$$
\begin{aligned}
t_k &= b^k x - \lfloor b^k x \rfloor, \\
d_n &= \lfloor b^n x \rfloor - b \lfloor b^{n-1} x \rfloor .
\end{aligned}
$$
Then $0 \le t_k < 1$ and $d_n \in \{0, 1, \dots, b-1\}$ (proved below). We call $d_n$ the $n$th **base-$b$ digit** of $x$. When $b$ and $x$ need to be named, we say "the base-$b$ digit $d_n$ of $x$".

**Words.** For a natural number $l$, a finite sequence $u = u_1 u_2 \cdots u_l$ of $l$ elements of $\{0, 1, \dots, b-1\}$ is called a base-$b$ **word** of length $l$. Here $u_1 u_2 \cdots u_l$ is not a product. For a natural number $N$ put
$$
\begin{aligned}
&\operatorname{occ}(N; u) \\
&\quad = |\{n \in \mathbb{N} : n \le N, \\
&\qquad d_{n+j-1} = u_j\ (1 \le j \le l)\}| .
\end{aligned}
$$
This is the number of positions, among those at most $N$, at which $u$ begins.

**Definition.** The number $x$ is **normal in base $b$** exactly when, for every natural number $l$ and every base-$b$ word $u$ of length $l$,
$$
\lim_{N \to \infty} \frac{\operatorname{occ}(N; u)}{N} = \frac{1}{b^l} .
$$
It is **simply normal in base $b$** exactly when this holds with $l = 1$ for every base-$b$ word $u$ of length $1$. It is a **normal number** exactly when it is normal in base $b$ for every integer $b \ge 2$.

The following hold.

1. (Digits and intervals)
   - (i) For every natural number $n$, $d_n = \lfloor b\,t_{n-1} \rfloor$ and $t_n = b\,t_{n-1} - d_n$.
   - (ii) For every natural number $n$,
     $$
     x - \lfloor x \rfloor = \sum_{j=1}^{n} \frac{d_j}{b^j} + \frac{t_n}{b^n} .
     $$
     There is no natural number $K$ such that $d_n = b - 1$ for every natural number $n$ greater than $K$.
   - (iii) For a word $u$ of length $l$ put $m(u) = \sum_{j=1}^{l} u_j b^{l-j}$. The function assigning $m(u)$ to $u$ is a bijection from the set of all base-$b$ words of length $l$ to $\{0, 1, \dots, b^l - 1\}$. For an integer $k \ge 0$, we have $d_{k+j} = u_j$ for every $j$ with $1 \le j \le l$ exactly when
     $$
     \frac{m(u)}{b^l} \le t_k < \frac{m(u) + 1}{b^l} .
     $$
2. (In terms of equidistribution) $x$ is normal in base $b$ exactly when the sequence whose $n$th term is $b^n x$ is equidistributed modulo $1$.
3. (Rational numbers) If $x$ is rational, then $x$ is not normal in base $b$ for any integer $b \ge 2$. Hence a real number that is normal in some base $b$ is irrational, and normal numbers are irrational.
4. (Adding an integer) If $m$ is an integer, then for every natural number $n$ the $n$th base-$b$ digit of $x + m$ equals that of $x$. Hence $x + m$ is normal in base $b$ exactly when $x$ is, and $x + m$ is a normal number exactly when $x$ is.
5. (Frequencies of single digits are not enough) The base-$2$ digit $d_n$ of $\dfrac{1}{3}$ is $0$ if $n$ is odd and $1$ if $n$ is even. The number $\dfrac{1}{3}$ is simply normal in base $2$ but not normal in base $2$.
:::

## 직관

$b = 10$이고 $x \ge 0$이면 $d_n$은 소수점 아래 $n$번째 숫자입니다. $10^n x$는 소수점을 $n$칸 옮긴 수이고, $t_n$은 옮긴 뒤 소수점 아래에 남은 부분입니다. $x$가 음수이면 $x$ 대신 $x - \lfloor x \rfloor$의 숫자를 읽는 셈입니다. $0.4999\cdots$처럼 $9$가 끝없이 이어지는 표기는 (1)의 (ii)에 의해 나오지 않으므로 숫자는 $x$마다 하나로 정해집니다.

공정한 십면체 주사위를 끝없이 던져 숫자를 적어 나간다고 합시다. 길게 보면 $7$은 열 번에 한 번, 이어진 두 자리 $25$는 백 번에 한 번, 이어진 세 자리 $250$은 천 번에 한 번 나올 것으로 기대합니다. $10$진 정규인 수는 숫자가 이 기대대로 나오는 수입니다. 비유에서 "몇 번에 한 번"이 정의의 $1/b^l$이고, "길게 보면"이 $N \to \infty$의 극한입니다. 다만 정의는 비율만 말하고, 숫자가 실제로 우연히 정해졌는지는 묻지 않습니다.

(2)는 세는 문제를 위치의 문제로 바꿉니다. $n + 1$번째 자리에서 $25$가 시작한다는 것은 $t_n$이 $0.25$ 이상 $0.26$ 미만이라는 것과 같습니다. 그러니 $25$의 비율은 점 $t_n$이 이 짧은 구간에 드는 비율이고, 모든 낱말의 비율이 맞는다는 것은 눈금이 $1/b^l$인 구간마다 점이 제 몫만큼 든다는 것입니다. 아무 구간이나 이런 눈금 구간들로 안팎에서 얼마든지 가깝게 채울 수 있어서 등분포가 됩니다.

## 증명

:::idea
$b^l t_k$의 바닥을 숫자로 쓰면 $d_{k+1}, \dots, d_{k+l}$을 $b$진법으로 읽은 수가 된다. 그래서 낱말의 비율은 길이가 $1/b^l$인 눈금 구간에 드는 비율이다. 일반 구간은 눈금 구간들로 안쪽과 바깥쪽에서 끼운다.
:::

:::hint
$b^{l-j} d_{k+j} = b^{l-j} \lfloor b^{k+j} x \rfloor - b^{l-j+1} \lfloor b^{k+j-1} x \rfloor$이다. $j = 1, \dots, l$에 대하여 더하면 이웃한 항이 지워진다.
:::

:::hint
(2)에서 $c$ 이상 $e$ 미만인 구간에 통째로 들어가는 눈금 구간은 적어도 $(e - c) b^l - 2$개이고, 이 구간과 만나는 눈금 구간은 많아야 $(e - c) b^l + 2$개이다.
:::

:::proof
$b$는 자연수이므로 $0$ 이상인 정수 $k$에서 $b^k$은 자연수이다([[power-of-a-real-number|실수의 거듭제곱]]의 (7)과 $b^0 = 1$). 지수법칙은 그 항목의 (2)이다. $0 \le t_k < 1$은 바닥 함수의 (3)이다. $l$이 $0$ 이상인 정수일 때 $b^l \lfloor b^k x \rfloor$는 정수이고 $b^l t_k = b^{k+l} x - b^l \lfloor b^k x \rfloor$이므로 바닥 함수의 (2)에 의해
$$
\lfloor b^l t_k \rfloor = \lfloor b^{k+l} x \rfloor - b^l \lfloor b^k x \rfloor
$$
이다. 이 식을 (가)라 하자.

**(1)** (i) (가)에서 $l = 1$, $k = n - 1$로 두면 $\lfloor b\,t_{n-1} \rfloor = d_n$이다. $0 \le b\,t_{n-1} < b$이므로 바닥 함수의 (1)의 (i), (ii)에 의해 $0 \le d_n < b$이고, $d_n$은 정수이므로 $d_n \in \{0, \dots, b - 1\}$이다. 또
$$
\begin{aligned}
b\,t_{n-1} - d_n &= b^n x - b \lfloor b^{n-1} x \rfloor \\
&\quad - \lfloor b^n x \rfloor + b \lfloor b^{n-1} x \rfloor \\
&= t_n
\end{aligned}
$$
이다.

(ii) $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $t_0 = x - \lfloor x \rfloor$이고 (i)에 의해 모든 자연수 $n$에서 $t_{n-1} = d_n/b + t_n/b$이므로 $n = 1$일 때 성립한다. $n$에서 성립하면 $t_n/b^n = d_{n+1}/b^{n+1} + t_{n+1}/b^{n+1}$을 넣어 $n + 1$에서도 성립한다.

$n > K$인 모든 자연수 $n$에서 $d_n = b - 1$인 자연수 $K$가 있다고 가정하자. $y = b^K x$로 두면 $y$의 $j$번째 $b$진 숫자는 $\lfloor b^{K+j} x \rfloor - b \lfloor b^{K+j-1} x \rfloor = d_{K+j} = b - 1$이고 $y - \lfloor y \rfloor = t_K$이며 $b^n y - \lfloor b^n y \rfloor = t_{K+n}$이다. $\frac{b-1}{b^j} = \frac{1}{b^{j-1}} - \frac{1}{b^j}$이므로 $\sum_{j=1}^{n} \frac{b-1}{b^j} = 1 - \frac{1}{b^n}$이고($n$에 대한 귀납법), 앞의 식을 $y$에 쓰면 모든 자연수 $n$에서
$$
t_K = 1 - \frac{1}{b^n} + \frac{t_{K+n}}{b^n} \ge 1 - \frac{1}{b^n}
$$
이다. 곧 $1 - t_K \le 1/b^n$이다. [[bernoulli-inequality|베르누이 부등식]]에 의해 모든 자연수 $n$에서 $b^n = (1 + (b - 1))^n \ge 1 + n(b - 1) > n$이다. 이것을 (나)라 하자. 그래서 모든 자연수 $n$에서 $1 - t_K < 1/n$이다. $1 - t_K > 0$이므로 [[archimedean-property|아르키메데스 성질]]의 (3)에 어긋난다. 따라서 그런 $K$는 없다.

(iii) 전단사라는 것을 $l$에 대한 귀납법으로 보인다. $l = 1$이면 $m(u) = u_1$이므로 분명하다. $l$에서 성립한다고 하고 길이 $l + 1$인 낱말 $u$의 처음 $l$글자로 된 낱말을 $u'$이라 하면 $m(u) = b\,m(u') + u_{l+1}$이다. $0 \le m(u') \le b^l - 1$이고 $0 \le u_{l+1} \le b - 1$이므로 $0 \le m(u) \le b(b^l - 1) + b - 1 = b^{l+1} - 1$이다. 거꾸로 $0 \le i \le b^{l+1} - 1$인 정수 $i$에 대하여 [[division-theorem|나눗셈 정리]]에 의해 $i = qb + r$, $0 \le r < b$인 정수 $q$, $r$이 정확히 한 쌍 있다. $q \le -1$이면 $i \le -b + r < 0$이고 $q \ge b^l$이면 $i \ge b^{l+1}$이므로 $0 \le q \le b^l - 1$이다. 귀납 가정에 의해 $m(u') = q$인 $u'$이 정확히 하나 있으므로, $m(u) = i$인 $u$는 $u'$ 뒤에 $r$을 붙인 것 하나뿐이다.

이제 $1 \le j \le l$에서 $v_j = d_{k+j}$인 낱말 $v$를 생각하자. $e_j = b^{l-j} \lfloor b^{k+j} x \rfloor$($0 \le j \le l$)로 두면 $v_j b^{l-j} = e_j - e_{j-1}$이다. 이것을 더하면 이웃한 항이 지워져 (가)에 의해
$$
\begin{aligned}
m(v) &= e_l - e_0 \\
&= \lfloor b^{k+l} x \rfloor - b^l \lfloor b^k x \rfloor \\
&= \lfloor b^l t_k \rfloor
\end{aligned}
$$
이다. $v = u$인 것은 정확히 $m(v) = m(u)$일 때이고, 바닥 함수의 (1)에 의해 이것은 정확히 $m(u) \le b^l t_k < m(u) + 1$일 때이다. $b^l > 0$으로 나누면 결론을 얻는다.

**(2)** 자연수 $l$을 정하고 $B = b^l$으로 두자. $n$번째 항이 $b^n x$인 수열에서 바닥을 뺀 수는 $t_n$($n \ge 1$)이다. $0 \le c < e \le 1$에 대하여 이 수열의 개수 $Z(N; c, e)$를 법 1로 등분포인 수열의 것이라 하고, $0 \le i \le B - 1$인 정수 $i$마다 $g_i(N) = Z(N; i/B, (i+1)/B)$로 둔다. $m(u) = i$인 낱말 $u$에 대하여 (1)의 (iii)에 의해 $\operatorname{occ}(N; u)$는 $0 \le k \le N - 1$이고 $i/B \le t_k < (i+1)/B$인 정수 $k$의 개수이고($k = n - 1$), $g_i(N)$은 $1 \le k \le N$에서 같은 조건을 만족하는 $k$의 개수이다. 두 범위에 함께 드는 $k$를 빼면 한쪽에는 $k = 0$, 다른 쪽에는 $k = N$만 남으므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해
$$
|\operatorname{occ}(N; u) - g_i(N)| \le 1
$$
이다. 따라서 $\operatorname{occ}(N; u)/N$이 $1/B$로 가는 것은 정확히 $g_i(N)/N$이 $1/B$로 갈 때이다([[limit-of-sum-and-product|극한의 사칙연산]]의 (1), (2)와 [[squeeze-lemma]]).

수열이 등분포이면 정의에서 $g_i(N)/N$은 $(i+1)/B - i/B = 1/B$로 간다. $l$과 $u$는 아무것이나 잡았으므로 $x$는 $b$진 정규이다.

거꾸로 $x$가 $b$진 정규라 하자. (1)의 (iii)에 의해 $0 \le i \le B - 1$인 정수 $i$마다 $m(u) = i$인 $u$가 있으므로, 모든 $l$과 $i$에서 $g_i(N)/N$은 $1/B$로 간다. $0 \le c < e \le 1$과 $\varepsilon > 0$을 잡는다. (나)의 $b^l > l$과 아르키메데스 성질의 (3)에 의해 $2/B < \varepsilon/2$인 $l$이 있으므로 그런 $l$을 하나 정한다. 정수의 집합
$$
\begin{aligned}
I &= \{i : \lfloor cB \rfloor + 1 \le i \le \lfloor eB \rfloor - 1\}, \\
J &= \{i : \lfloor cB \rfloor \le i \le \lfloor eB \rfloor, \\
&\qquad i \le B - 1\}
\end{aligned}
$$
를 생각하자. $0 \le cB$이고 $eB \le B$이므로 둘 다 $\{0, \dots, B - 1\}$의 부분집합이다. $i \in I$이면 $cB < i$이고 $i + 1 \le eB$이므로 $i/B \le t_n < (i+1)/B$에서 $c \le t_n < e$가 나온다. 또 $c \le t_n < e$이면 $i = \lfloor B t_n \rfloor$은 바닥 함수의 (2)에 의해 $J$의 원소이고 $i/B \le t_n < (i+1)/B$이다. $t_n$마다 이런 $i$는 하나뿐이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)과 (4)의 (iv)로 세면
$$
\begin{aligned}
\sum_{i \in I} \frac{g_i(N)}{N} &\le \frac{Z(N; c, e)}{N} \\
&\le \sum_{i \in J} \frac{g_i(N)}{N}
\end{aligned}
$$
이다. $N \to \infty$이면 왼쪽은 $|I|/B$로, 오른쪽은 $|J|/B$로 간다(극한의 사칙연산의 (1)을 유한 번 쓴다). 바닥 함수의 (1)에서 $eB - 1 < \lfloor eB \rfloor \le eB$이고 $cB - 1 < \lfloor cB \rfloor \le cB$이므로
$$
\begin{aligned}
|I| &\ge \lfloor eB \rfloor - \lfloor cB \rfloor - 1 \\
&> (e - c)B - 2, \\
|J| &\le \lfloor eB \rfloor - \lfloor cB \rfloor + 1 \\
&< (e - c)B + 2
\end{aligned}
$$
이다($I$가 공집합이면 $|I| = 0$이고 첫 부등식의 오른쪽은 $0$ 이하이다). 그래서 왼쪽의 극한은 $e - c - \varepsilon/2$보다 크고, 오른쪽의 극한은 $e - c + \varepsilon/2$보다 작다. $N$이 크면 왼쪽 합은 $e - c - \varepsilon$보다 크고 오른쪽 합은 $e - c + \varepsilon$보다 작으므로 $|Z(N; c, e)/N - (e - c)| < \varepsilon$이다. $\varepsilon$, $c$, $e$는 아무것이나 잡았으므로 수열은 등분포이다.

**(3)** $x = p/q$이고 $p$는 정수, $q$는 자연수라 하자([[rational-numbers-field|유리수체]]의 (2)의 (ii)). $b^n p$를 $q$로 나눈 나머지를 $r_n$이라 하면 바닥 함수의 (4)에 의해 $r_n = b^n p - q \lfloor b^n x \rfloor$이므로 $t_n = r_n/q$이다. 따라서 $\{t_n : n \in \mathbb{N}\}$은 $\{0, 1/q, \dots, (q-1)/q\}$의 부분집합이고 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다. 법 1로 등분포인 수열의 (6)에 의해 $n$번째 항이 $b^n x$인 수열은 등분포가 아니고, (2)에 의해 $x$는 $b$진 정규가 아니다. $b$는 아무것이나 잡았다. 나머지 두 문장은 이 결과와 정규수의 정의에서 나온다.

**(4)** $b^n m$과 $b^{n-1} m$은 정수이므로 바닥 함수의 (2)에 의해
$$
\begin{aligned}
&\lfloor b^n (x + m) \rfloor - b \lfloor b^{n-1} (x + m) \rfloor \\
&\quad = \lfloor b^n x \rfloor + b^n m \\
&\qquad - b \lfloor b^{n-1} x \rfloor - b^n m \\
&\quad = d_n
\end{aligned}
$$
이다. 정규인지는 숫자만으로 정해지므로 나머지가 나온다.

**(5)** $b = 2$, $x = 1/3$이라 하자. $t_0 = 1/3$이다. $t_{n-1} = 1/3$이면 (1)의 (i)에 의해 $d_n = \lfloor 2/3 \rfloor = 0$이고 $t_n = 2/3$이다. $t_{n-1} = 2/3$이면 $d_n = \lfloor 4/3 \rfloor = 1$이고 $t_n = 1/3$이다. 그래서 $n$이 홀수이면 $d_n = 0$, 짝수이면 $d_n = 1$이다. $N$ 이하인 자연수 가운데 짝수는 $\lfloor N/2 \rfloor$개이고 홀수는 $N - \lfloor N/2 \rfloor$개이다. $N/2 - 1 < \lfloor N/2 \rfloor \le N/2$이므로 두 비율은 모두 $1/2$로 가고, $1/3$은 $2$진 단순 정규이다. 그러나 이웃한 두 숫자가 모두 $0$인 자리는 없으므로 낱말 $00$에 대하여 $\operatorname{occ}(N; 00) = 0$이고 비율의 극한은 $0$이지 $1/4$이 아니다. 따라서 $1/3$은 $2$진 정규가 아니다(이것은 (3)에서도 나온다).
:::

## 예시와 반례

:::example[2/3 과 낱말 101]
$b = 2$, $u = 101$이면 $m(u) = 4 + 0 + 1 = 5$이고 (1)의 (iii)의 구간은 $5/8$ 이상 $6/8$ 미만입니다. $x = 2/3$이면 $t_0 = 2/3$이 이 구간에 듭니다. 실제로 $2/3$의 $2$진 숫자는 $1, 0, 1, 0, \dots$이고 처음 세 숫자가 $101$입니다.
:::

:::example[1/7 의 10진 숫자]
$1/7$의 $10$진 숫자는 $1, 4, 2, 8, 5, 7$이 되풀이됩니다. $0$, $3$, $6$, $9$는 한 번도 나오지 않으므로 $1/7$은 $10$진 단순 정규도 아닙니다. $t_n$의 값은 $1/7, \dots, 6/7$의 여섯 개뿐이고, 이것이 (3)의 증명에서 쓴 유한성입니다.
:::

:::counterexample[길이 2 까지만 맞는 수]
$1/5$의 $2$진 숫자는 $0, 0, 1, 1$이 되풀이됩니다. $0$과 $1$의 비율이 $1/2$이고, 네 낱말 $00$, $01$, $11$, $10$이 차례로 하나씩 시작하므로 길이 $2$인 낱말의 비율도 모두 $1/4$입니다. 그러나 $000$은 한 번도 나오지 않습니다. 정의에서 "모든 자연수 $l$"을 "$l \le 2$"로 줄이면 뜻이 달라진다는 것을 보여 줍니다.
:::

## 역사와 맥락

출처로 든 개관 논문(2024)에 따르면 정규수는 보렐이 1909년에 들여왔습니다. 같은 논문은 거의 모든 실수가 모든 $b$에서 정규라는 것을 보렐이 증명했다고 적습니다. 여기서 "거의 모든"은 르베그 측도의 말입니다. $1, 2, 3, \dots$의 십진 표기를 차례로 이어 붙인 $0.123456789101112\cdots$가 $10$진 정규라는 것은 챔퍼나운이 증명했습니다.

반면 우리가 잘 아는 상수에 대해서는 아는 것이 거의 없습니다. 같은 논문은 $\pi$, $e$, $\sqrt{2}$ 같은 상수가 주어진 밑에서 정규임을 증명하는 일은 전혀 가망이 없다고 대체로 여겨진다고 적습니다. 수치 실험의 결과는 정규일 것이라는 쪽을 가리킵니다. 연분수에 관한 다른 출처(2024)는 자연스러운 무리수 대부분에 대하여, 십진 숫자 하나하나가 무한히 자주 나타나는지조차 알려지지 않았고 $\pi$도 그렇다고 적습니다.

## 확인 질문

:::check[$x$가 $10$진 정규이면 숫자 $0$이 백 번 잇달아 나오는 자리가 있을까?]
있습니다. $0$을 $100$개 늘어놓은 낱말 $u$에 대하여 $\operatorname{occ}(N; u)/N$은 $1/10^{100}$로 갑니다. 이런 자리가 유한 개뿐이라면 비율은 $0$으로 가야 하므로, 그런 자리는 무한히 많습니다.
:::

:::check[$x$가 $10$진 정규이면 $10x$도 $10$진 정규일까?]
그렇습니다. $10x$의 $n$번째 숫자는 $\lfloor 10^{n+1} x \rfloor - 10 \lfloor 10^n x \rfloor$, 곧 $x$의 $n + 1$번째 숫자입니다. 낱말마다 처음 $N$자리에서 센 개수는 $x$의 것과 많아야 $1$만큼 다르므로 비율의 극한이 같습니다.
:::
