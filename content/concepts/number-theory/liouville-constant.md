---
title: 리우빌 상수
title_en: Liouville's Constant
aliases: [리우빌 상수, 초월수의 구체적인 예, Liouville's constant]
kind: theorem
field: number-theory
msc: ["11J81"]
level: undergrad
summary: "2 이상인 자연수 b 와 1 부터 b 까지의 자연수로 된 수열에 대하여, k 번째 항을 b 의 k! 제곱으로 나누어 모두 더한 수는 리우빌 수이고 따라서 초월수이다. 특히 소수점 아래 1!, 2!, 3!, … 번째 자리가 1 이고 나머지가 0 인 수는 초월수이다. 양 끝이 다른 모든 열린구간에 리우빌 수가 있다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, mathematical-induction, even-and-odd, prime-number, power-of-a-real-number, factorial, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-of-a-series, geometric-series, algebraic-number, liouville-number, arithmetic-of-liouville-numbers]
proof: full
sources:
  - ref: afp-transcendental-numbers
    loc: "Liouville_Numbers.thy:243–386, standard_liouville, standard_liouville_is_liouville, transcendental_standard_liouville, transcendental_liouville_constant"
    checked: original
    note: "출처는 q ≥ 2 이고 0 ≤ p_k < q 이며 0 이 아닌 p_k 가 끝없이 많을 때 p_k/q^{(k+1)!} 의 합이 리우빌 수임을 증명한다. (2)의 수와 분수의 모양이 같다. 이 항목은 분자를 1 부터 b 까지로 잡아 0 이 끝없이 많은지 따지는 일을 없앴고, 대신 분자가 b 인 것을 허락했다. 두 범위는 어느 쪽도 다른 쪽을 포함하지 않는다. (4)의 L 이 초월수라는 것은 transcendental_liouville_constant 이고, 출처도 밑이 10 인 이 수를 리우빌 상수라 부른다."
  - ref: mathlib4-transcendental-numbers
    loc: "NumberTheory_Transcendental_Liouville_LiouvilleNumber.lean:10–32 (파일의 설명 글), :42–50, liouvilleNumber, :97–124, remainder_lt', :143–147, remainder_lt, :151–165, partialSum_eq_rat, :171–188, liouville_liouvilleNumber, transcendental_liouvilleNumber; NumberTheory_Transcendental_Liouville_Residual.lean:84–86, dense_liouville"
    checked: original
    note: "출처는 1/m^{i!} 을 i = 0 부터 더한다. 0! = 1! 이므로 m 분의 1 이 두 번 더해진 수이고, 이 항목은 k = 1 부터 더한다. 나머지를 첫 항과 등비급수로 누르는 길은 remainder_lt' 와 같다. 출처의 설명 글은 고전적으로 m = 2 인 것이 'Liouville's constant' 라고 불린다고 적는다. 이 항목은 b = 10 인 수를 그 이름으로 부른다. (4)의 둘째 문장은 dense_liouville 과 같은 내용이고, 출처는 리우빌 수 전체의 위상적 성질에서 이것을 얻는다."
  - ref: metamath-set-mm
    loc: "set.mm:385233–385235, aaliou3"
    checked: original
    note: "출처는 2^{-k!} 을 k = 1 부터 더한 수가 대수적 수가 아님을 증명한다. (3)에서 b = 2 이고 모든 a_k 가 1 인 경우이다."
  - ref: kumar-thangadurai-waldschmidt-liouville
    loc: "1절 Introduction, Proposition 5 (p.4), 7절 Proof of Proposition 5 (p.14)"
    checked: original
    note: "출처의 Proposition 5 는 리우빌 수로 된 집합 S_{q,u} 가 공집합이 아니면 ℝ 에서 조밀하다는 것을 담고 있다. 유리수를 더해 옮긴 수들로 보이며, (4)의 둘째 문장의 증명과 같은 길이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
급수의 합 $\sum_{k=n+1}^{\infty}$은 [[sum-of-a-series|급수의 합의 기호]]의 것이고, 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것, 계승 $k!$($k \ge 1$)은 [[factorial|계승]]의 것, 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 리우빌 수는 [[liouville-number|리우빌 수]]의 것, 초월수는 [[algebraic-number|대수적 수와 초월수]]의 것이다. $b$를 $2$ 이상인 자연수라 하고, $(a_k)$를 모든 항이 $\{1, \dots, b\}$의 원소인 수열이라 하자.

1. (꼬리의 크기) $1/b^{k!}$의 급수는 수렴하고, $0$ 이상인 모든 정수 $n$에 대하여
   $$
   0 < \sum_{k=n+1}^{\infty} \frac{1}{b^{k!}} \le \frac{2}{b^{(n+1)!}}
   $$
   이다.
2. (부분합의 오차) $a_k/b^{k!}$의 급수는 수렴한다. 그 합을 $x$라 하고, 자연수 $n$에 대하여
   $$
   u_n = \sum_{k=1}^{n} a_k\, b^{n! - k!}
   $$
   으로 두면 $u_n$은 자연수이고
   $$
   0 < x - \frac{u_n}{b^{n!}} \le \frac{2b}{b^{(n+1)!}}
   $$
   이다.
3. (리우빌 수) $x = \sum_{k=1}^{\infty} \dfrac{a_k}{b^{k!}}$은 리우빌 수이다. 따라서 $x$는 초월수이다.
4. (**리우빌 상수**와 조밀성) $b = 10$이고 모든 $a_k$가 $1$인 수
   $$
   \begin{aligned}
   L &= \sum_{k=1}^{\infty} \frac{1}{10^{k!}} \\
   &= 0.110001\,000000 \\
   &\qquad 000000\,000001\dots
   \end{aligned}
   $$
   을 **리우빌 상수**(Liouville's constant)라 한다. $L$은 초월수이다. 또 $c < d$인 모든 실수 $c$, $d$에 대하여 열린구간 $(c, d)$에 리우빌 수가 있다.
:::

:::english
Let $b \ge 2$ be a natural number, and let $(a_k)$ be a sequence all of whose terms belong to $\{1, \dots, b\}$.

1. (Size of the tail) The series with terms $1/b^{k!}$ converges, and for every integer $n \ge 0$
   $$
   0 < \sum_{k=n+1}^{\infty} \frac{1}{b^{k!}} \le \frac{2}{b^{(n+1)!}}.
   $$
2. (Error of the partial sums) The series with terms $a_k/b^{k!}$ converges. Let $x$ be its sum, and for a natural number $n$ put
   $$
   u_n = \sum_{k=1}^{n} a_k\, b^{n! - k!}.
   $$
   Then $u_n$ is a natural number and
   $$
   0 < x - \frac{u_n}{b^{n!}} \le \frac{2b}{b^{(n+1)!}}.
   $$
3. (Liouville numbers) The number $x = \sum_{k=1}^{\infty} a_k/b^{k!}$ is a Liouville number. Hence $x$ is transcendental.
4. (**Liouville's constant** and density) The number $L = \sum_{k=1}^{\infty} 1/10^{k!} = 0.110001000000000000000001\dots$, obtained from $b = 10$ and $a_k = 1$ for all $k$, is called **Liouville's constant**. It is transcendental. Moreover, for all real numbers $c < d$ the open interval $(c, d)$ contains a Liouville number.
:::

## 직관

$L$을 소수로 적으면 $1$번째, $2$번째, $6$번째, $24$번째, $120$번째 자리에만 $1$이 있습니다. $24$번째 자리까지 적고 멈춘 수는 분모가 $10^{24}$인 분수입니다. 그런데 다음 $1$은 $120$번째 자리에서야 나오므로 이 분수의 오차는 $10^{-120}$ 정도, 곧 분모의 다섯제곱의 역수 정도입니다. 한 단계 더 가면 분모는 $10^{120}$이고 오차는 $10^{-720}$ 정도, 곧 분모의 여섯제곱의 역수 정도입니다.

이렇게 되는 까닭은 계승이 $(n+1)! = (n+1) \cdot n!$로 자라기 때문입니다. $n$번째에서 멈춘 분수의 분모를 $q = b^{n!}$이라 하면 오차는 $b^{-(n+1)!} = 1/q^{n+1}$ 정도입니다. 지수가 $n$과 함께 끝없이 커집니다. 만약 $1$이 $2^k$번째 자리에만 있다면 오차는 늘 $1/q^2$ 정도에 머물러 이 논증이 통하지 않습니다.

분자 $a_k$는 자리마다 아무렇게나 골라도 됩니다. $1$ 이상이라는 조건은 오차가 $0$이 되지 않게 하고, $b$ 이하라는 조건은 오차가 커지지 않게 합니다. 이 자유 덕분에 리우빌 수를 아주 많이 만들 수 있습니다.

## 증명

:::idea
$k$가 $1$ 커지면 $k!$은 적어도 $1$ 커지므로 꼬리는 공비가 $1/b$인 등비급수로 눌린다. $n$번째 부분합은 분모가 $q = b^{n!}$인 분수이고, 오차 $2b/b^{(n+1)!}$은 $(n+1)! = n \cdot n! + n!$에 의해 $1/q^n$에 $2b/b^{n!}$을 곱한 것이다.
:::

:::hint[꼬리를 등비급수로 누르기]
$k \ge n + 1$일 때 $k! \ge (n+1)! + (k - n - 1)$임을 보인다.
:::

:::hint[작은 n]
$2b/b^{n!} < 1$은 $n$이 작으면 거짓일 수 있다. $b = 2$, $n = 2$일 때를 계산해 본다. 정의의 $n$이 작을 때는 더 큰 번호의 분수를 써도 되는가?
:::

:::proof
**쓰는 사실.** "급수의 합"은 급수의 합의 기호 항목을, "거듭제곱"은 실수의 거듭제곱 항목을 가리킨다. 부등식의 계산은 [[order-properties-of-reals|실수의 순서의 성질]]로 한다. 정수의 합과 곱은 정수이고([[even-and-odd|짝수와 홀수]]의 진술), 자연수는 $1$ 이상이다([[prime-number|소수]]의 (Z1)).

**(1)의 증명.** $n$을 $0$ 이상인 정수라 하자. $k \ge n + 1$인 모든 정수 $k$에서
$$
k! \ge (n+1)! + (k - n - 1)
$$
임을 $k$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $k = n + 1$이면 양변이 같다. $k$에서 성립하면, 계승의 (1), (2)와 $k + 1 \ge 2$, $k! \ge 1$에 의해
$$
(k+1)! = (k+1)\,k! \ge 2\,k! \ge k! + 1
$$
이므로 $k + 1$에서도 성립한다. $b \ge 2 > 1$이므로 지수가 커지면 거듭제곱도 작아지지 않는다(거듭제곱의 (6)의 (iv)). 따라서 $\rho = 1/b$로 두면
$$
0 < \frac{1}{b^{k!}} \le \frac{1}{b^{(n+1)!}}\, \rho^{k-n-1}
$$
이다. $0 < \rho \le 1/2$이므로 오른쪽 항의 급수는 [[geometric-series|등비급수]]이고 수렴하며, 1부터 다시 번호 붙이면 첫째 항이 $1/b^{(n+1)!}$, 공비가 $\rho$이다. 그 합은 급수의 합의 (6)의 (i)에 의해 $\dfrac{1}{b^{(n+1)!}} \cdot \dfrac{1}{1 - \rho} \le \dfrac{2}{b^{(n+1)!}}$이다. 급수의 합의 (4)의 (iii)에 의해 $k \ge n + 1$에서 정해진 항 $1/b^{k!}$의 급수도 수렴하고 그 합은 이 값 이하이다. $n = 0$으로 두면 $1/b^{k!}$의 급수 전체가 수렴한다. 항이 모두 양수이므로 급수의 합의 (4)의 (ii)에 의해 꼬리의 합은 그 첫 항 $1/b^{(n+1)!}$ 이상이고, 따라서 양수이다.

**(2)의 증명.** $0 < a_k/b^{k!} \le b \cdot 1/b^{k!}$이므로 (1)과 급수의 합의 (3), (4)의 (iii)에 의해 $a_k/b^{k!}$의 급수는 수렴한다. 자연수 $n$을 잡는다. $1 \le k \le n$이면 $k! \le n!$이므로 $b^{n! - k!}$은 자연수이고(거듭제곱의 (7)), $u_n$은 자연수의 유한 합이므로 자연수이다. $b^{n!} = b^{n! - k!} b^{k!}$이므로 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1)에 의해
$$
\frac{u_n}{b^{n!}} = \sum_{k=1}^{n} \frac{a_k}{b^{k!}}
$$
이다. 급수의 합의 (2)에 의해
$$
x - \frac{u_n}{b^{n!}} = \sum_{k=n+1}^{\infty} \frac{a_k}{b^{k!}}
$$
이다. 모든 $k$에서 $1 \le a_k \le b$이므로 급수의 합의 (3), (4)의 (i)에 의해 이 합은 $\sum_{k=n+1}^{\infty} 1/b^{k!}$ 이상이고 그 $b$배 이하이다. (1)을 쓰면 결론을 얻는다.

**(3)의 증명.** 자연수 $m$을 잡고 $m$과 $3$ 가운데 작지 않은 것을 $n$이라 하자. $q = b^{n!}$, $p = u_n$으로 두면 $q \ge b \ge 2$이고, (2)에 의해 $0 < x - p/q$이다. 계승의 (1)에 의해 $(n+1)! = n \cdot n! + n!$이므로 $b^{(n+1)!} = q^n b^{n!}$이고
$$
x - \frac{p}{q} \le \frac{2b}{b^{(n+1)!}} = \frac{2b}{b^{n!}} \cdot \frac{1}{q^n}
$$
이다. $n \ge 3$이므로 (1)의 증명의 부등식에 의해 $n! \ge 3! = 6$이고 $2b/b^{n!} \le 2b/b^6 = 2/b^5 \le 1/16 < 1$이다. 따라서 $x - p/q < 1/q^n \le 1/q^m$이다. $m$은 아무 자연수였으므로 $x$는 리우빌 수이고, 리우빌 수의 (3)에 의해 초월수이다.

**(4)의 증명.** (3)을 $b = 10$, $a_k = 1$에 쓰면 $L$은 리우빌 수이고 초월수이다. $L$에 [[arithmetic-of-liouville-numbers|리우빌 수에 유리수를 더하고 곱하기]]의 (2)를 쓰면 $(c, d)$에 속하는 리우빌 수가 있다. $L$의 소수 표시는 $10^{-1} + 10^{-2} + 10^{-6} + 10^{-24}$에, (1)에 의해 $2 \cdot 10^{-120}$ 이하인 꼬리를 더한 것을 적은 것이다.
:::

## 예시와 반례

:::example[L 에 가까운 분수]
$n = 3$이면 $u_3/10^{6} = 110001/1000000$이고 $L$과의 차이는 (2)의 식으로는 $20/10^{24}$ 이하, (1)로 바로 어림하면 $2/10^{24}$ 이하입니다. 분모는 $10^6$인데 오차는 분모의 네제곱의 역수 $1/10^{24}$ 정도입니다. 분모가 $10^6$인 분수로 재면 보통은 오차가 $1/10^6$쯤 되는 것과 견주어 보세요.
:::

:::example[자리마다 분자를 달리한 수]
$b = 10$이고 $a_k$가 홀수 번호에서 $3$, 짝수 번호에서 $7$이면 $x = 0.370003000000000000000007\dots$입니다. (3)에 의해 이 수도 초월수입니다. $b = 2$이고 모든 $a_k$가 $2$이면 $x = 2\sum_{k=1}^{\infty} 1/2^{k!}$입니다. $a_k = b$를 허락해도 (3)은 그대로 성립합니다.
:::

:::counterexample[분자가 0 이어도 된다고 하면]
$a_k \ge 1$을 빼고 $a_1 = 1$, $k \ge 2$에서 $a_k = 0$으로 두면 $x = 1/b$이 되어 유리수입니다. (2)에서 $0 < x - u_n/b^{n!}$이 거짓이 됩니다.
:::

:::counterexample[계승 대신 번호 k 를 쓰면]
$1/b^{k!}$을 $1/b^k$으로 바꾸고 모든 $a_k$를 $1$로 두면 합은 $1/(b - 1)$이고 유리수입니다. $n$번째 부분합의 분모는 $b^n$, 오차는 $1/((b-1)b^n)$이어서 분모의 첫째 거듭제곱만큼만 정확합니다. 계승이 빠르게 자란다는 것이 (3)에서 꼭 필요합니다.
:::

## 확인 질문

:::check[b = 2 이고 a_k 가 모두 2 일 때, (2)의 어림만으로 n = 2 의 분수의 오차가 분모의 제곱의 역수보다 작다고 할 수 있는가?]
할 수 없습니다. $q = 2^{2!} = 4$이므로 $1/q^2 = 1/16$이고, (2)의 어림은 $x - u_2/4 \le 4/2^{6} = 1/16$이어서 등호를 없애지 못합니다. 실제 오차는 $2(1/2^6 + 1/2^{24} + \cdots)$, 곧 $1/32$보다 조금 큰 수여서 $1/16$보다 작기는 합니다. 증명이 $n \ge 3$인 분수만 쓰는 것은 이런 경우를 따로 살피지 않기 위해서입니다.
:::

:::check[L 의 소수점 아래 100 번째 자리와 720 번째 자리는 무엇인가?]
$100$은 어떤 자연수의 계승도 아니므로($4! = 24$, $5! = 120$) $100$번째 자리는 $0$입니다. $720 = 6!$이므로 $720$번째 자리는 $1$입니다.
:::
