---
title: 유리수와 유한 단순 연분수
title_en: Rational Numbers as Finite Simple Continued Fractions
aliases: [유리수의 연분수 전개, 유리수의 두 연분수 표현, 유한 단순 연분수의 유일성, 끝항이 1인 연분수, continued fraction of a rational number, rational continued fractions, two representations of a rational number]
kind: theorem
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 유한 단순 연분수의 값은 유리수이고, 거꾸로 모든 유리수는 유한 단순 연분수의 값이다. 그 항은 유클리드 호제법의 몫이다. 마지막 항이 2 이상이거나 항이 하나인 표현은 하나뿐이고, 모든 유리수는 정확히 두 가지로 유한 단순 연분수로 쓰이며 두 표현의 항의 개수는 하나 차이라서 마지막 항의 번호의 홀짝이 다르다. 기약분수 꼴 a/b 를 표현의 pₙ/qₙ 과 맞대면 pₙ = a, qₙ = b 이다.
requires: [prime-number, well-ordering-principle, even-and-odd, mathematical-induction, strong-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, rational-and-irrational-numbers, divisibility, greatest-common-divisor, division-theorem, euclidean-algorithm, rational-numbers-field, floor-function, finite-continued-fraction, continued-fraction-convergents, convergent-determinant-identity]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.2절 Finite Continued Fractions, 5.2.3 소절 Every Rational Number is Represented, Proposition 5.2.14 (pp.100–101); 5.3절 Infinite Continued Fractions, Proposition 5.3.12 (p.107); 5.8절 Exercises, 5.2 (p.121)
    checked: original
    note: "Proposition 5.2.14 는 0 이 아닌 모든 유리수가 단순 연분수로 나타난다는 것을 진술하고, 증명은 기약분수 a/b(b ≥ 1) 에 Algorithm 1.1.13(유클리드 호제법)을 써서 a = b·a0 + r1, b = r1·a1 + r2, …, r_{n−1} = rn·an 을 얻은 뒤 a/b = a0 + 1/(b/r1), b/r1 = a1 + 1/(r1/r2), … 로 다시 적어 a/b = [a0, a1, …, an] 을 얻는다. 이 항목의 (2)는 같은 길을 분모에 대한 강한 귀납으로 적은 것이고, 출처가 '0 이 아닌' 유리수로 진술하는 것과 달리 0 도 포함한다(0 = [0;]). 출처는 그 뒤(p.101)에 0 이 아닌 유리수는 정확히 두 가지로 나타나며 예로 2 = [1, 1] = [2] 라고 적고 연습문제 5.2 를 가리킨다. 연습문제 5.2 는 0 이 아닌 모든 유리수가 정확히 두 가지로 유한 단순 연분수로 나타남을 보이라고 하며 예로 2 = [1, 1] = [2] 와 1/3 = [0, 3] = [0, 2, 1] 을 든다. 이 항목의 (4)가 그 내용이고, 0 에도 성립한다(0 = [0;] = [−1; 1]). 반례 '값이 같은 $[2; 1]$과 $[3;]$' 는 출처의 2 = [1, 1] = [2] 와 같은 발상이다. 확인 질문 '$\\tfrac{31}{11}$의 두 유한 단순 연분수 표현은?' 은 연습문제 5.2 의 예 1/3 = [0, 3] = [0, 2, 1] 과 같은 종류의 계산이다. Proposition 5.3.12 는 유리수에 연분수 절차를 쓰면 끝난다는 것을 진술하고, 증명은 호제법으로 얻은 [b0, …, bm] 에서 m > 0 이면 [b1, …, bm] = 1 이 될 수 없다고 하고 'Repeating this argument enough times proves the claim' 으로 끝낸다. 이 항목의 (2)의 (ii)가 호제법의 전개는 마지막 항이 2 이상이거나 항이 하나라는 것을 진술하며, 출처가 이 증명에서 쓰는 '[b1, …, bm] = 1 이면 m = 1, b1 = 1' 에 해당하는 사실이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 简单连分数 소절, continued-fraction.md:54–70; 连分数表示的求法 소절, continued-fraction.md:88–96; 连项式 소절의 예, 375–381"
    checked: original
    note: "54–60행은 모든 유리수가 정확히 두 가지 방식으로 연분수로 나타나고 두 표현의 길이는 하나가 홀수, 하나가 짝수이며 차이는 마지막 항이 1 인지뿐이라고 x = [a_0, …, a_n] = [a_0, …, a_n − 1, 1] 로 적고, 마지막 항이 1 이 아닌 것을 标准表示, 1 인 것을 非标准表示라 부른다. 이 항목의 (3), (4)에 해당하며, 증명은 적지 않는다. 62–70행의 예는 5/3 = [1, 1, 1, 1] = [1, 1, 2] 이고, 확인 질문 '$\\tfrac{31}{11}$의 두 유한 단순 연분수 표현은?' 과 같은 종류의 계산이다. 88–96행은 유리수 x = p/q 에서 a_k = ⌊p_k/q_k⌋, r_{k+1} = q_k/(p_k mod q_k) 이므로 계산이 p 와 q 에 대한 유클리드 호제법(辗转相除法)이라고 적으며, 이 항목의 (2)의 마지막 문장과 같은 내용이다. 375–381행의 예는 X/Y 가 정수 X 이면 그 표현이 [X] 와 [X − 1, 1] 두 가지라고 적으며 (4)의 (i)의 n = 0 경우이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 유리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것, 기약분수 꼴은 [[rational-numbers-field|유리수체]]의 (2)의 것, $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것, 나눗셈의 몫과 나머지는 [[division-theorem|나눗셈 정리]]의 것, $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 유한 연분수와 그 값, 항, 유한 단순 연분수는 [[finite-continued-fraction|유한 연분수]]의 것이고, $p_k$, $q_k$는 [[continued-fraction-convergents|수렴분수와 점화식]]의 것이다.

유한 단순 연분수 $a_0, a_1, \dots, a_n$의 값이 $x$일 때, 그것을 $x$의 **유한 단순 연분수 표현**이라 한다. $n = 0$이거나 $a_n \ge 2$인 표현을 **끝항이 $1$이 아닌 표현**, $n \ge 1$이고 $a_n = 1$인 표현을 **끝항이 $1$인 표현**이라 한다. 모든 표현은 둘 가운데 정확히 하나이다.

1. (값은 유리수) 유한 단순 연분수의 값은 유리수이다.
2. (호제법으로 얻는 표현) 모든 유리수 $x$는 끝항이 $1$이 아닌 유한 단순 연분수 표현을 갖는다. 더 자세히, $x = \dfrac{a}{b}$이고 $a$는 정수, $b$는 자연수이며 $a$를 $b$로 나눈 몫과 나머지가 $s$, $r$($a = sb + r$, $0 \le r < b$)이라 하자.
   - (i) $r = 0$이면 $x = s$이고 $[s;]$는 $x$의 끝항이 $1$이 아닌 표현이다.
   - (ii) $r \ne 0$이면 $\dfrac{b}{r} > 1$이고, $\dfrac{b}{r}$의 끝항이 $1$이 아닌 표현을 $d_0, d_1, \dots, d_l$이라 하면 $d_0 \ge 1$이며 $s, d_0, d_1, \dots, d_l$은 $x$의 끝항이 $1$이 아닌 표현이다.

   (3)에 의해 이렇게 얻는 표현은 $a$, $b$를 어떻게 잡든 같다. 그 첫 항은 $\lfloor x \rfloor = s$이고, 그 뒤의 항은 [[euclidean-algorithm|유클리드 호제법]]을 $(a, b)$에서 시작했을 때 둘째 단계부터 차례로 나오는 몫이다.
3. (끝항이 $1$이 아닌 표현은 하나) $a_0, \dots, a_n$과 $b_0, \dots, b_{n'}$이 같은 값의 끝항이 $1$이 아닌 유한 단순 연분수 표현이면 $n = n'$이고 $0 \le k \le n$인 모든 $k$에서 $a_k = b_k$이다. 이때 $a_0 = \lfloor x \rfloor$이다.
4. (정확히 두 표현) 유리수 $x$의 끝항이 $1$이 아닌 표현을 $a_0, \dots, a_n$이라 하자.
   - (i) $n \ge 1$이면 $a_0, \dots, a_{n-1}, a_n - 1, 1$은 $x$의 끝항이 $1$인 표현이고, $n = 0$이면 $a_0 - 1, 1$은 $x$의 끝항이 $1$인 표현이다.
   - (ii) $x$의 유한 단순 연분수 표현은 $a_0, \dots, a_n$과 (i)의 것, 정확히 둘이다. 두 표현의 항의 개수는 $n + 1$과 $n + 2$이다.
5. (마지막 번호의 홀짝) 모든 유리수 $x$와 정수 $h$에 대하여, $x$의 유한 단순 연분수 표현 $c_0, \dots, c_N$으로서 $N - h$가 짝수인 것이 정확히 하나 있다.
6. (기약분수 꼴과 $p_n$, $q_n$) 유리수 $x$의 기약분수 꼴이 $\dfrac{a}{b}$($b \ge 1$, $\gcd(a, b) = 1$)이고 $a_0, \dots, a_n$이 $x$의 유한 단순 연분수 표현이면, 그 $p_n$, $q_n$은 $p_n = a$, $q_n = b$이다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic of real numbers, the order axioms and the order properties of real numbers, rational numbers are as in the entry on rational and irrational numbers, the lowest-terms form is as in (2) of the entry on the field of rational numbers, $\gcd$ is as in the entry on the greatest common divisor, quotient and remainder are as in the division theorem, and $\lfloor x \rfloor$ is as in the entry on the floor function. Finite continued fractions, their values, terms and finite simple continued fractions are as in the entry on finite continued fractions, and $p_k$, $q_k$ are as in the entry on convergents.

When the value of a finite simple continued fraction $a_0, a_1, \dots, a_n$ is $x$, we call it a **finite simple continued fraction representation** of $x$. A representation with $n = 0$ or $a_n \ge 2$ is a **representation whose last term is not $1$**, and one with $n \ge 1$ and $a_n = 1$ is a **representation whose last term is $1$**. Every representation is exactly one of the two.

1. (Values are rational) The value of a finite simple continued fraction is a rational number.
2. (Representation from the Euclidean algorithm) Every rational number $x$ has a finite simple continued fraction representation whose last term is not $1$. More precisely, let $x = a/b$ with $a$ an integer and $b$ a natural number, and let $s$, $r$ be the quotient and remainder of $a$ divided by $b$ ($a = sb + r$, $0 \le r < b$).
   - (i) If $r = 0$, then $x = s$ and $[s;]$ is a representation of $x$ whose last term is not $1$.
   - (ii) If $r \ne 0$, then $b/r > 1$, and if $d_0, d_1, \dots, d_l$ is a representation of $b/r$ whose last term is not $1$, then $d_0 \ge 1$ and $s, d_0, d_1, \dots, d_l$ is a representation of $x$ whose last term is not $1$.

   By (3), the representation obtained this way does not depend on the choice of $a$, $b$. Its first term is $\lfloor x \rfloor = s$, and the following terms are the quotients produced, from the second step on, by the Euclidean algorithm started at $(a, b)$.
3. (Uniqueness of the representation whose last term is not $1$) If $a_0, \dots, a_n$ and $b_0, \dots, b_{n'}$ are representations of the same value whose last terms are not $1$, then $n = n'$ and $a_k = b_k$ for every $0 \le k \le n$. Moreover $a_0 = \lfloor x \rfloor$.
4. (Exactly two representations) Let $a_0, \dots, a_n$ be the representation of a rational number $x$ whose last term is not $1$.
   - (i) If $n \ge 1$, then $a_0, \dots, a_{n-1}, a_n - 1, 1$ is a representation of $x$ whose last term is $1$; if $n = 0$, then $a_0 - 1, 1$ is one.
   - (ii) The finite simple continued fraction representations of $x$ are exactly two: $a_0, \dots, a_n$ and the one in (i). They have $n + 1$ and $n + 2$ terms.
5. (Parity of the last index) For every rational number $x$ and every integer $h$, there is exactly one finite simple continued fraction representation $c_0, \dots, c_N$ of $x$ with $N - h$ even.
6. (Lowest terms and $p_n$, $q_n$) If $a/b$ ($b \ge 1$, $\gcd(a, b) = 1$) is the lowest-terms form of a rational number $x$ and $a_0, \dots, a_n$ is a finite simple continued fraction representation of $x$, then its $p_n$, $q_n$ are $p_n = a$ and $q_n = b$.
:::

## 직관

유리수 $\dfrac{a}{b}$를 연분수로 펼치는 것은 호제법 그 자체입니다. $a = sb + r$이면 $\dfrac{a}{b} = s + \dfrac{r}{b} = s + \dfrac{1}{b/r}$이고, 남은 $\dfrac{b}{r}$에 같은 일을 되풀이합니다. 분모가 $b$에서 $r$로 줄어들므로 언젠가 나머지가 $0$이 되어 끝납니다. 그래서 유리수의 연분수는 유한합니다.

표현이 둘인 까닭은 마지막 항 하나에 있습니다. 마지막 항 $a_n$은 $(a_n - 1) + \dfrac{1}{1}$로도 쓸 수 있으므로, 끝에 $1$을 덧붙인 표현이 하나 더 생깁니다. 거꾸로 끝항이 $1$인 표현은 그 $1$을 앞 항에 더해 되돌릴 수 있습니다. 끝항이 $1$이 아닌 표현은 첫 항이 바닥 $\lfloor x \rfloor$로 정해지고 나머지도 하나씩 정해지므로 하나뿐입니다. 두 표현은 항의 개수가 하나 차이이므로 마지막 번호가 하나는 짝수, 하나는 홀수입니다. 그래서 마지막 번호의 홀짝을 정해 두면 그런 표현이 정확히 하나 있습니다(5).

## 증명

:::idea
(1)은 [[continued-fraction-convergents|수렴분수와 점화식]]의 (5)이다. (2)는 분모 $b$에 대한 강한 귀납으로 직관의 호제법을 적은 것이다. (3)은 항의 개수에 대한 귀납으로, 첫 항이 둘 다 바닥과 같다는 것([[finite-continued-fraction|유한 연분수]]의 (6))과 첫 항을 떼어 낸 나머지가 같은 값을 갖는다는 것을 쓴다. (4)는 끝항이 $1$인 표현을 연분수 (3)의 (iii)으로 끝항이 $1$이 아닌 표현으로 바꾸어 (3)에 넘긴다.
:::

:::hint
(3)에서 $n = 0$인데 $n' \ge 1$이면, 연분수 (6)의 (ii)를 $b_0, \dots, b_{n'}$에 써서 값 $x$가 정수가 아니라는 것을 얻는다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수가 짝수이거나 홀수이며 둘 다는 아니라는 것과 정수의 합·차·곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (10)"처럼, 유한 연분수의 번호는 "연분수 (6)의 (ii)"처럼, 수렴분수와 점화식의 번호는 "점화식 (5)"처럼, 바닥 함수의 번호는 "바닥 (4)"처럼 짚고, 앞에 아무것도 없는 번호는 이 항목의 번호이다.

**(1)** 점화식 (5)의 마지막 문장이다.

**(2)** 자연수 $b$에 대한 [[strong-induction|강한 귀납]]으로, "분모가 $b$인 모든 분수 $\dfrac{a}{b}$($a$는 정수)에 대하여 (i), (ii)가 성립하고 $\dfrac{a}{b}$는 끝항이 $1$이 아닌 표현을 갖는다"를 보인다. $b$보다 작은 모든 자연수에서 이것이 성립한다고 하자. 정수 $a$와 [[division-theorem|나눗셈 정리]]의 몫과 나머지 $s$, $r$을 잡는다.

$r = 0$이면 $a = sb$이므로 $x = \dfrac{sb}{b} = s$이다. 항이 하나인 $[s;] = s$는 유한 단순 연분수이고 $n = 0$이므로 끝항이 $1$이 아닌 표현이다.

$r \ne 0$이면 $0 < r < b$이다. $\dfrac{a}{b} = \dfrac{sb + r}{b} = s + \dfrac{r}{b}$이고((K1)–(K12)), $0 < r < b$에서 순서 (6)의 (iv)에 의해 $0 < \dfrac{r}{b} < 1$이다. 따라서 순서 (6)의 (i), (ii)에 의해 $\dfrac{b}{r} = \left(\dfrac{r}{b}\right)^{-1} > 1$이다. $\dfrac{b}{r}$은 분모 $r$이 $b$보다 작은 자연수인 분수이므로 귀납 가정에 의해 끝항이 $1$이 아닌 표현 $d_0, \dots, d_l$을 갖는다. 그런 표현을 아무것이나 하나 잡는다. 연분수 (6)의 (ii)에 의해 $d_0 = \left\lfloor \dfrac{b}{r} \right\rfloor$이고, $\dfrac{b}{r} > 1$이므로 바닥 (1)의 (i)에 의해 $d_0 \ge 1$이다. $d_0$은 정수이므로 자연수이고, $d_1, \dots, d_l$도 자연수이므로 $s, d_0, \dots, d_l$은 유한 단순 연분수이다. 연분수 (2)에 의해
$$
\begin{aligned}
[s; d_0, \dots, d_l] &= s + \frac{1}{[d_0; \dots, d_l]} \\
&= s + \frac{r}{b} = x
\end{aligned}
$$
이고, 항이 $l + 2 \ge 2$개이며 마지막 항은 $l = 0$이면 $d_0 = \dfrac{b}{r}$, $l \ge 1$이면 $d_l$이다. $l \ge 1$이면 $d_l \ge 2$이다. $l = 0$이면 $d_0 = \dfrac{b}{r} > 1$이고 $d_0$이 정수이므로 (Z1)에 의해 $d_0 \ge 2$이다. 어느 쪽이든 마지막 항이 $2$ 이상이므로 $s, d_0, \dots, d_l$은 $x$의 끝항이 $1$이 아닌 표현이다.

$b$가 자연수인 모든 분수에 대하여 이것이 성립하고, [[rational-and-irrational-numbers|유리수]]의 정의에 의해 유리수 $x$는 $x = \dfrac{a}{b}$($b \ne 0$)로 쓰이며 $b < 0$이면 $x = \dfrac{-a}{-b}$이므로 분모를 자연수로 잡을 수 있다. 따라서 모든 유리수가 끝항이 $1$이 아닌 표현을 갖는다. 첫 항 $s$는 바닥 (4)에 의해 $\left\lfloor \dfrac{a}{b} \right\rfloor$이다. 호제법에 관한 문장은 (ii)를 되풀이해 읽은 것이다. 호제법의 첫 단계가 $(a, b)$에서 몫 $s$와 나머지 $r$을 내고, $r \ne 0$이면 다음 단계는 $(b, r)$에서 시작하는데, 이것이 $\dfrac{b}{r}$에 (2)를 쓰는 것과 같다.

**(3)** 항의 개수에 대한 귀납으로, "$n \ge 0$에서, 항이 $n + 1$개인 끝항이 $1$이 아닌 유한 단순 연분수 $a_0, \dots, a_n$과 같은 값의 끝항이 $1$이 아닌 아무 유한 단순 연분수 $b_0, \dots, b_{n'}$에 대하여 $n = n'$이고 모든 $k$에서 $a_k = b_k$이다"를 보인다. 두 연분수의 값을 $x$라 하자. 둘 다 끝항이 $1$이 아니므로 연분수 (6)의 (ii)에 의해 $a_0 = \lfloor x \rfloor = b_0$이고, 이것이 마지막 문장이다.

$n = 0$이라 하자. $x = [a_0;] = a_0$은 정수이다. 연분수 (6)의 (ii)를 $b_0, \dots, b_{n'}$에 쓰면 $x$가 정수이므로 $n' = 0$이다. 따라서 $n' = n$이고 $b_0 = a_0$이다.

$n \ge 1$이고 항이 $n$개인 경우에 명제가 성립한다고 하자. 연분수 (6)의 (ii)에 의해 $x$는 정수가 아니므로, 같은 진술을 $b_0, \dots, b_{n'}$에 쓰면 $n' \ne 0$, 곧 $n' \ge 1$이다. 연분수 (2)에 의해
$$
\begin{aligned}
a_0 + \frac{1}{[a_1; \dots, a_n]} &= x \\
&= b_0 + \frac{1}{[b_1; \dots, b_{n'}]}
\end{aligned}
$$
이고, $a_0 = b_0$이므로 두 역수가 같고, 따라서 $[a_1; \dots, a_n] = [b_1; \dots, b_{n'}]$이다. $a_1, \dots, a_n$(번호를 $0$부터 다시 매긴 열)은 첫 항이 자연수, 곧 정수이고 나머지 항이 자연수인 유한 단순 연분수이고 항이 $n$개이다. $n = 1$이면 항이 하나이고, $n \ge 2$이면 마지막 항이 $a_n \ge 2$이므로, 어느 쪽이든 끝항이 $1$이 아닌 표현이다. $b_1, \dots, b_{n'}$도 같다. 귀납 가정에 의해 $n - 1 = n' - 1$이고 $1 \le k \le n$에서 $a_k = b_k$이다.

**(4)** (i) $n \ge 1$이면 $a_n \ge 2$이므로 $a_n - 1 \ge 1$은 자연수이고, $a_0, \dots, a_{n-1}, a_n - 1, 1$은 항이 $n + 2$개이며 $1$번째 이후의 항이 자연수인 유한 단순 연분수이다. 연분수 (3)의 (iii)을 이 열($n + 1 \ge 2$, 마지막 항 $1$)에 쓰면 그 값은 $[a_0; \dots, a_{n-1}, (a_n - 1) + 1] = x$이다. $n = 0$이면 $a_0 - 1, 1$은 유한 단순 연분수이고 연분수 (3)의 (iii)의 둘째 문장에 의해 그 값은 $(a_0 - 1) + 1 = a_0 = x$이다. 둘 다 끝항이 $1$이다.

(ii) $c_0, \dots, c_N$이 $x$의 유한 단순 연분수 표현이라 하자. 끝항이 $1$이 아니면 (3)에 의해 $a_0, \dots, a_n$과 같다. 끝항이 $1$이면 $N \ge 1$이고 $c_N = 1$이다. $N \ge 2$이면 연분수 (3)의 (iii)에 의해 $c_0, \dots, c_{N-2}, c_{N-1} + 1$도 $x$의 표현이고 마지막 항 $c_{N-1} + 1 \ge 2$이므로 끝항이 $1$이 아니다. $N = 1$이면 $[c_0 + 1;]$이 $x$의 끝항이 $1$이 아닌 표현이다. (3)에 의해 이 표현은 $a_0, \dots, a_n$이다. 따라서 $N \ge 2$이면 $n = N - 1 \ge 1$이고 $a_k = c_k$($k \le n - 1$), $a_n = c_{N-1} + 1$이어서 $c_0, \dots, c_N$은 (i)의 $a_0, \dots, a_{n-1}, a_n - 1, 1$이다. $N = 1$이면 $n = 0$이고 $a_0 = c_0 + 1$이어서 $c_0, c_1$은 (i)의 $a_0 - 1, 1$이다. 두 표현은 항의 개수가 $n + 1$과 $n + 2$로 다르므로 서로 다르다.

**(5)** (4)에 의해 $x$의 표현은 마지막 번호가 $n$인 것과 $n + 1$인 것, 둘뿐이다. 정수 $n - h$와 $n + 1 - h$ 가운데 정확히 하나가 짝수이다. 실제로 $n - h$가 짝수이면 $n + 1 - h$는 홀수이고, $n - h$가 홀수이면 $n + 1 - h$는 짝수이다(짝수와 홀수의 진술). 따라서 조건을 만족하는 표현이 정확히 하나이다.

**(6)** [[convergent-determinant-identity|수렴분수의 행렬식 항등식]]의 (4)의 (i)에 의해 $\gcd(p_n, q_n) = 1$이고 $q_n \ge 1$이며, 점화식 (3)에 의해 $\dfrac{p_n}{q_n} = x = \dfrac{a}{b}$이다. [[rational-numbers-field|유리수체]]의 (2)의 (iii)에 의해 기약분수 꼴은 하나뿐이므로 $p_n = a$, $q_n = b$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\tfrac{45}{16}$을 호제법으로 펼치기]
$45 = 2 \cdot 16 + 13$, $16 = 1 \cdot 13 + 3$, $13 = 4 \cdot 3 + 1$, $3 = 3 \cdot 1 + 0$이므로 (2)에 의해
$$
\frac{45}{16} = [2; 1, 4, 3]
$$
이고 마지막 항이 $3 \ge 2$인 끝항이 $1$이 아닌 표현입니다. 다른 하나의 표현은 (4)의 (i)에 의해 $[2; 1, 4, 2, 1]$입니다. 앞의 것은 마지막 번호가 $3$, 뒤의 것은 $4$입니다. $p_{-1}, \dots, p_3 = 1, 2, 3, 14, 45$, $q_{-1}, \dots, q_3 = 0, 1, 1, 5, 16$이므로 (6)대로 $p_3 = 45$, $q_3 = 16$입니다.
:::

:::example[음수 $-\tfrac{7}{3}$과 $0$]
$-7 = (-3) \cdot 3 + 2$, $3 = 1 \cdot 2 + 1$, $2 = 2 \cdot 1 + 0$이므로 $-\tfrac{7}{3} = [-3; 1, 2] = [-3; 1, 1, 1]$입니다. 첫 항은 $\lfloor -\tfrac{7}{3} \rfloor = -3$이고 $-2$가 아닙니다. 정수 $0$은 (2)의 (i)에 의해 $[0;]$이고, 다른 표현은 (4)의 (i)에 의해 $[-1; 1] = -1 + 1$입니다.
:::

:::counterexample[값이 같은 $[2; 1]$과 $[3;]$]
(3)에는 "끝항이 $1$이 아니다"라는 조건이 필요합니다. 끝항이 $1$인 $[2; 1] = 2 + 1 = 3$과 끝항이 $1$이 아닌 $[3;] = 3$은 값이 같지만 항의 개수가 다릅니다. 첫 항도 $2 \ne 3$이고, $[2; 1]$의 첫 항은 바닥 $\lfloor 3 \rfloor = 3$과 다릅니다.
:::

## 확인 질문

:::check[$\tfrac{31}{11}$의 두 유한 단순 연분수 표현은?]
$31 = 2 \cdot 11 + 9$, $11 = 1 \cdot 9 + 2$, $9 = 4 \cdot 2 + 1$, $2 = 2 \cdot 1$이므로 $\tfrac{31}{11} = [2; 1, 4, 2]$이고, 다른 하나는 $[2; 1, 4, 1, 1]$입니다. 확인하면 $[4; 2] = \tfrac{9}{2}$, $[1; 4, 2] = \tfrac{11}{9}$, $[2; 1, 4, 2] = 2 + \tfrac{9}{11} = \tfrac{31}{11}$입니다.
:::

:::check[$\tfrac{31}{11}$의 표현 가운데 마지막 번호 $N$이 짝수인 것은?]
$[2; 1, 4, 2]$는 $N = 3$, $[2; 1, 4, 1, 1]$은 $N = 4$이므로 (5)의 $h = 0$에 해당하는 것은 $[2; 1, 4, 1, 1]$입니다.
:::
