---
title: 수렴분수의 행렬식 항등식과 기약성
title_en: Determinant Identity for Convergents and Lowest Terms
aliases: [수렴분수의 행렬식 항등식, 수렴분수의 기약성, 이웃한 수렴분수의 차, determinant identity for convergents, convergents in lowest terms]
kind: theorem
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 유한 연분수의 pₖ, qₖ 에 대하여 pₖqₖ₋₁ − pₖ₋₁qₖ = (−1)^{k+1}, pₖqₖ₋₂ − pₖ₋₂qₖ = (−1)^k aₖ 이고, 이로부터 이웃한 수렴분수의 차와 마지막에 실수 t 를 붙인 값과 수렴분수의 차를 얻는다. 단순 연분수에서는 pₖ/qₖ 가 기약분수 꼴이고, 분모 qₖ 는 증가하며 qₖ ≥ k, qₖ ≥ F_{k+1} 이다.
requires: [prime-number, well-ordering-principle, even-and-odd, mathematical-induction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, divisibility, greatest-common-divisor, rational-and-irrational-numbers, rational-numbers-field, fibonacci-numbers, finite-continued-fraction, continued-fraction-convergents]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.2절 Finite Continued Fractions, 5.2.1 소절 Partial Convergents, Proposition 5.2.7, Remark 5.2.8 (p.98), Corollary 5.2.10 (pp.98–99); 5.3절, Theorem 5.3.6 의 증명 (p.104), Theorem 5.3.8 의 증명 (p.105), Theorem 5.3.10 의 증명 (p.106); 5.2.1 소절, SAGE Example 5.2.9 (p.98), SAGE Example 5.2.11 (p.99); 5.7절, Lemma 5.7.5 의 증명 (p.119)
    checked: original
    note: "Proposition 5.2.7 은 0 ≤ n ≤ m 에서 pn q_{n−1} − qn p_{n−1} = (−1)^{n−1} (5.2.2) 과 pn q_{n−2} − qn p_{n−2} = (−1)^n an (5.2.3) 을 진술하고, 이와 같은 것(Equivalently)으로 수렴분수의 차 pn/qn − p_{n−1}/q_{n−1} = (−1)^{n−1}/(qn q_{n−1}) 과 pn/qn − p_{n−2}/q_{n−2} = (−1)^n an/(qn q_{n−2}) 를 적는다. 이 항목의 (1), (2), (3)의 (i)(ii)에 해당하며, 지수 n − 1 대신 n + 1 을 써서 n = 0 에서도 지수가 0 이상이 되게 했다(값은 같다). 출처는 (5.2.3) 을 n = 0 에서도 진술하며 그때 p_{−2}, q_{−2} 를 쓴다. 이 항목은 p_{−2} 를 두지 않으므로 (2)를 1 ≤ k 에서 진술한다. Remark 5.2.8 은 두 식을 2 × 2 행렬의 행렬식으로 읽는다. Corollary 5.2.10 은 단순 연분수에서 pn/qn 이 기약(lowest terms)이라는 것을 'd | (−1)^{n−1}, so d = 1' 로 보이며, (4)의 첫 문장에 해당한다. Theorem 5.3.6 의 증명(p.104)은 1/(q_{2n} q_{2n−1}) ≤ 1/(2n(2n − 1)) 에서, Theorem 5.3.10 의 증명(p.106)은 1/(qn q_{n+1}) ≤ 1/(n(n + 1)) 에서 qn ≥ n 을 따로 증명하지 않고 쓴다. 이 항목은 그것을 (5)에서 증명한다. Theorem 5.3.8 은 a_n 이 실수(n ≥ 1 에서 a_n > 0)인 열을 다루며, 그 증명(p.105)은 'Since an > 0 for n > 0, the sequence {qn} is increasing, so qi ≥ 1 for all i ≥ 0' 이라고 적는다(그림으로 대조했다). 항이 실수이면 이것은 성립하지 않을 수 있고, 반례 '항이 $1$보다 작은 $[0; \\tfrac{1}{10}, \\tfrac{1}{10}]$의 분모'의 q_1 = 1/10 < 1 = q_0 이 그 예이다. 이 항목의 (5)는 단순 연분수에서 진술한다. 5.2.2 소절의 SAGE Example 5.2.12(p.99)는 항이 모두 1 인 연분수 [1, 1, 1, 1, 1, 1, 1, 1] 의 수렴분수를 그리며, 예 '모든 항이 $1$인 $[1; 1, 1, 1, 1]$의 분모'와 같은 종류의 연분수이다. Theorem 5.3.10 의 증명은 x − cn = (−1)^n/(qn(qn/tn + q_{n−1})) 꼴의 식을 얻으며, 이것은 (3)의 (iii)에 t = 1/tn 을 넣은 것과 같다. SAGE Example 5.2.9(p.98)는 π 의 연분수의 처음 몇 항에서 pn q_{n−1} − qn p_{n−1} 의 값 1, −1, 1, … 과 pn q_{n−2} − qn p_{n−2} 의 값 3, −7, 15, … 를 계산해 Proposition 5.2.7 을 확인하며, 예 '$[1; 4, 2, 3]$의 행렬식 항등식' 과 같은 발상이다. SAGE Example 5.2.11(p.99)은 [1, 2, 3, 4, 5] 의 수렴분수로 Corollary 5.2.10 을 보인다. Lemma 5.7.5 의 증명(p.119)은 'Since q_{m+1} ≥ q_m + 1 and q_0 = 1' 이라고 적으며 (5)의 (i)(ii)와 같은 내용이다. 이 항목의 (5)에 따르면 그 부등식은 m ≥ 1 에서 성립하고, m = 0, a_1 = 1 이면 q_1 = q_0 = 1 이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 渐近分数 절, continued-fraction.md:115–124, 递推关系 소절, continued-fraction.md:170–202; 误差估计 소절, continued-fraction.md:433–581"
    checked: original
    note: "출처는 행렬 곱 M(a_0)⋯M(a_{k−1}) 의 행렬식이 (−1)^k 라는 것으로 p_k 와 q_k 가 서로소임을 보인다(185행). 渐近分数的差分(439–451행)은 p_{k+1}q_k − p_k q_{k+1} = (−1)^k 와 x_{k+1} − x_k = (−1)^k/(q_{k+1}q_k) 를 진술하고, 이것은 (1)과 (3)의 (i)에서 첨자를 하나 옮긴 것이다. 495행은 x_{k+2} − x_k = (−1)^k a_{k+2}/(q_{k+2}q_k) 를 적고(이 항목의 (3)의 (ii)), 498행은 q_k = a_k q_{k−1} + q_{k−2} 이므로 분모가 피보나치 수열보다 느리지 않게 자란다고 적는다(이 항목의 (5)). 误差 명제의 증명 끝(557행)은 q_k ≤ q_{k+1} 을 쓰며 (5)의 (ii)의 끝 문장이다. 559–565행의 推论은 p_k/q_k 가 기약분수라는 것을 차분 공식에 베주 정리를 써서 보인다(이 항목의 (4)의 (i)). 569–581행의 예 二元一次不定方程的求解 는 A/B = [a_0, …, a_k] 에서 p_k q_{k−1} − p_{k−1} q_k = (−1)^{k−1} 을 써서 일차 부정방정식 Ax + By = C 의 해를 p_{k−1}, q_{k−1} 로 적으며, 확인 질문 '$38x - 7y = 1$인 정수 $x$, $y$를 하나 구하면?' 과 같은 발상이다. 115–124행의 황금비의 수렴분수 [1,1,1,1,1] = 8/5 까지의 계산은 예 '모든 항이 $1$인 $[1; 1, 1, 1, 1]$의 분모'와 같은 연분수를 쓴다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 거듭제곱 $(-1)^k$($k \ge 0$)는 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 유한 연분수와 그 값, 유한 단순 연분수는 [[finite-continued-fraction|유한 연분수]]의 것이고, $p_k$, $q_k$($-1 \le k \le m$)와 수렴분수는 [[continued-fraction-convergents|수렴분수와 점화식]]의 것이다. $\gcd$와 서로소는 [[greatest-common-divisor|최대공약수]]의 것, 기약분수 꼴은 [[rational-numbers-field|유리수체]]의 (2)의 것, $F_k$는 [[fibonacci-numbers|피보나치 수]]의 것이다.

아래에서 $m$은 $0$ 이상인 정수이고 $a_0, a_1, \dots, a_m$은 유한 연분수이며, $p_k$, $q_k$는 그 수렴분수의 분자와 분모이다.

1. (행렬식 항등식) $0 \le k \le m$인 모든 $k$에서
   $$
   p_k q_{k-1} - p_{k-1} q_k = (-1)^{k+1}
   $$
   이다.
2. (한 칸 건넌 항등식) $1 \le k \le m$인 모든 $k$에서
   $$
   p_k q_{k-2} - p_{k-2} q_k = (-1)^k a_k
   $$
   이다.
3. (수렴분수의 차)
   - (i) $1 \le k \le m$이면
     $$
     \frac{p_k}{q_k} - \frac{p_{k-1}}{q_{k-1}} = \frac{(-1)^{k+1}}{q_k q_{k-1}}
     $$
     이다.
   - (ii) $2 \le k \le m$이면
     $$
     \frac{p_k}{q_k} - \frac{p_{k-2}}{q_{k-2}} = \frac{(-1)^k a_k}{q_k q_{k-2}}
     $$
     이다.
   - (iii) $0 \le k \le m$이고 $t$가 양의 실수이면
     $$
     \begin{aligned}
     &[a_0; \dots, a_k, t] - \frac{p_k}{q_k} \\
     &\quad = \frac{(-1)^k}{q_k (t q_k + q_{k-1})}
     \end{aligned}
     $$
     이다.
4. (기약성) $a_0, \dots, a_m$이 유한 단순 연분수이고 $0 \le k \le m$이라 하자.
   - (i) $\gcd(p_k, q_k) = 1$이다. 따라서 $q_k \ge 1$이므로 $\dfrac{p_k}{q_k}$는 $k$번째 수렴분수의 기약분수 꼴이다.
   - (ii) $\gcd(q_k, q_{k-1}) = 1$이다. $p_k$와 $p_{k-1}$은 둘 다 $0$인 것이 아니고 $\gcd(p_k, p_{k-1}) = 1$이다.
5. (분모의 크기) $a_0, \dots, a_m$이 유한 단순 연분수라 하자.
   - (i) $q_0 = 1$이고, $m \ge 1$이면 $q_1 = a_1 \ge 1 = q_0$이다.
   - (ii) $1 \le k \le m$이면 $q_k \ge q_{k-1} + q_{k-2}$이고, $2 \le k \le m$이면 $q_{k-1} < q_k$이다. 따라서 $0 \le k \le m$이면 $q_{k-1} \le q_k$이다.
   - (iii) $0 \le k \le m$이면 $q_k \ge k$이고 $q_k \ge F_{k+1}$이다.
6. (무한 열) [[continued-fraction-convergents|수렴분수와 점화식]]의 (6)의 무한 열 $a_0, a_1, \dots$($k \ge 1$에서 $a_k > 0$)과 그 $p_k$, $q_k$에 대하여 (1)–(3)은 모든 $k$에서(각 식이 요구하는 $k$의 범위에서) 성립하고, $a_0$이 정수이고 $k \ge 1$에서 $a_k$가 자연수이면 (4), (5)도 모든 $k \ge 0$에서 성립한다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic of real numbers, the order axioms and the order properties of real numbers, and the power $(-1)^k$ ($k \ge 0$) is as in the entry on powers of real numbers. Finite continued fractions, their values and finite simple continued fractions are as in the entry on finite continued fractions, and $p_k$, $q_k$ ($-1 \le k \le m$) and convergents are as in the entry on convergents. $\gcd$ and coprime are as in the entry on the greatest common divisor, lowest terms is as in (2) of the entry on the field of rational numbers, and $F_k$ is the Fibonacci number.

Below, $m$ is an integer $\ge 0$, $a_0, a_1, \dots, a_m$ is a finite continued fraction, and $p_k$, $q_k$ are the numerators and denominators of its convergents.

1. (Determinant identity) For every $0 \le k \le m$, $p_k q_{k-1} - p_{k-1} q_k = (-1)^{k+1}$.
2. (Identity skipping one step) For every $1 \le k \le m$, $p_k q_{k-2} - p_{k-2} q_k = (-1)^k a_k$.
3. (Differences of convergents)
   - (i) If $1 \le k \le m$, then $p_k/q_k - p_{k-1}/q_{k-1} = (-1)^{k+1}/(q_k q_{k-1})$.
   - (ii) If $2 \le k \le m$, then $p_k/q_k - p_{k-2}/q_{k-2} = (-1)^k a_k/(q_k q_{k-2})$.
   - (iii) If $0 \le k \le m$ and $t$ is a positive real number, then $[a_0; \dots, a_k, t] - p_k/q_k = (-1)^k/(q_k(t q_k + q_{k-1}))$.
4. (Lowest terms) Let $a_0, \dots, a_m$ be a finite simple continued fraction and $0 \le k \le m$.
   - (i) $\gcd(p_k, q_k) = 1$. Hence, since $q_k \ge 1$, $p_k/q_k$ is the lowest-terms form of the $k$th convergent.
   - (ii) $\gcd(q_k, q_{k-1}) = 1$. Moreover, $p_k$ and $p_{k-1}$ are not both $0$, and $\gcd(p_k, p_{k-1}) = 1$.
5. (Size of the denominators) Let $a_0, \dots, a_m$ be a finite simple continued fraction.
   - (i) $q_0 = 1$, and if $m \ge 1$ then $q_1 = a_1 \ge 1 = q_0$.
   - (ii) If $1 \le k \le m$, then $q_k \ge q_{k-1} + q_{k-2}$, and if $2 \le k \le m$, then $q_{k-1} < q_k$. Hence $q_{k-1} \le q_k$ for $0 \le k \le m$.
   - (iii) If $0 \le k \le m$, then $q_k \ge k$ and $q_k \ge F_{k+1}$.
6. (Infinite sequences) For an infinite sequence $a_0, a_1, \dots$ ($a_k > 0$ for $k \ge 1$) as in (6) of the entry on convergents, with its $p_k$, $q_k$, (1)–(3) hold for every $k$ (in the range each formula requires), and if $a_0$ is an integer and $a_k$ is a natural number for $k \ge 1$, then (4) and (5) also hold for every $k \ge 0$.
:::

## 직관

(1)은 두 수 $\dfrac{p_k}{q_k}$, $\dfrac{p_{k-1}}{q_{k-1}}$를 통분했을 때 분자의 차가 늘 $\pm 1$이라는 말입니다. 열 벡터 $(p_k, q_k)$와 $(p_{k-1}, q_{k-1})$을 나란히 놓은 $2 \times 2$ 행렬의 행렬식이라고 보면 이름의 뜻이 보입니다. 점화식 $p_k = a_k p_{k-1} + p_{k-2}$는 "새 열은 앞 열의 $a_k$배에 그 앞의 열을 더한 것"이고, 한 열의 배수를 다른 열에 더해도 행렬식은 그대로이며 두 열을 맞바꾸면 부호만 바뀝니다. 그래서 한 단계마다 부호만 바뀌고, 처음 값 $p_0 q_{-1} - p_{-1} q_0 = -1$에서 시작해 $(-1)^{k+1}$이 됩니다.

이 식에서 곧바로 두 가지가 나옵니다. 하나는 (3)의 차입니다. 이웃한 수렴분수의 차는 $\dfrac{1}{q_k q_{k-1}}$ 크기이고 부호가 번갈아 바뀝니다. 다른 하나는 (4)의 기약성입니다. $p_k$와 $q_k$의 공약수 $d$는 왼쪽 $p_k q_{k-1} - p_{k-1} q_k$를 나누므로 $\pm 1$을 나누고, 그래서 $d = 1$입니다. 이 논법에는 $p_k$, $q_k$, $p_{k-1}$, $q_{k-1}$이 정수라는 것이 필요하고, 단순 연분수에서는 늘 그렇습니다.

(5)는 단순 연분수에서 분모가 적어도 피보나치 수처럼 커진다는 말입니다. 모든 항이 $1$이면 $q_k = q_{k-1} + q_{k-2}$로 가장 느리게 자라고, 그때 $q_k$가 정확히 $F_{k+1}$입니다. 항이 클수록 분모는 더 빨리 커집니다.

## 증명

:::idea
(1)은 점화식을 넣어 $k$에서의 식을 $k - 1$에서의 식의 $-1$배로 바꾸는 귀납이다. (2), (3)은 점화식과 (1)을 넣어 계산한다. (4)는 공약수가 $\pm 1$을 나눈다는 것, (5)는 점화식의 각 항이 $0$ 이상이라는 것이다.
:::

:::hint
(1)의 귀납 단계: $p_k q_{k-1} - p_{k-1} q_k = (a_k p_{k-1} + p_{k-2}) q_{k-1} - p_{k-1}(a_k q_{k-1} + q_{k-2})$에서 $a_k p_{k-1} q_{k-1}$이 지워진다.
:::

:::hint
(5)의 (iii)의 $q_k \ge F_{k+1}$은 "$q_{k-1} \ge F_k$이고 $q_k \ge F_{k+1}$"을 함께 귀납으로 보인다. 처음은 $q_{-1} = 0 = F_0$, $q_0 = 1 = F_1$이다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수의 합·차·곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (2)의 (iii)"처럼, [[continued-fraction-convergents|수렴분수와 점화식]]의 번호는 "수렴분수 (2)"처럼, 유한 연분수의 번호는 "연분수 (6)"처럼 짚고, 앞에 아무것도 없는 번호는 이 항목의 번호이다. 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 정의 $(-1)^{k+1} = (-1)^k \cdot (-1)$과 (K9)에 의해 $(-1)^{k+1} = -(-1)^k$, $(-1)^{k+2} = (-1)^k$로 쓴다. 귀납은 [[mathematical-induction|수학적 귀납법]]의 시작점이 $m$인 꼴이다.

**(1)** $k$에 대한 귀납으로 보인다. $k = 0$이면 $p_0 q_{-1} - p_{-1} q_0 = a_0 \cdot 0 - 1 \cdot 1 = -1 = (-1)^1$이다. $1 \le k \le m$이고 $k - 1$에서 성립한다고 하자. 점화식을 넣고 (K1)–(K3), (K9), (K12)로 정리하면
$$
\begin{aligned}
&p_k q_{k-1} - p_{k-1} q_k \\
&\quad = (a_k p_{k-1} + p_{k-2}) q_{k-1} \\
&\qquad - p_{k-1}(a_k q_{k-1} + q_{k-2}) \\
&\quad = p_{k-2} q_{k-1} - p_{k-1} q_{k-2} \\
&\quad = -(p_{k-1} q_{k-2} - p_{k-2} q_{k-1})
\end{aligned}
$$
이고, 귀납 가정에 의해 마지막 괄호는 $(-1)^k$이므로 $p_k q_{k-1} - p_{k-1} q_k = -(-1)^k = (-1)^{k+1}$이다.

**(2)** $1 \le k \le m$이면 같은 계산으로
$$
\begin{aligned}
&p_k q_{k-2} - p_{k-2} q_k \\
&\quad = (a_k p_{k-1} + p_{k-2}) q_{k-2} \\
&\qquad - p_{k-2}(a_k q_{k-1} + q_{k-2}) \\
&\quad = a_k (p_{k-1} q_{k-2} - p_{k-2} q_{k-1})
\end{aligned}
$$
이고, (1)을 $k - 1$($0 \le k - 1 \le m$)에 쓰면 괄호는 $(-1)^k$이다.

**(3)** 실수 $A$, $C$와 $0$이 아닌 실수 $B$, $D$에 대하여 $\dfrac{A}{B} - \dfrac{C}{D} = \dfrac{AD - CB}{BD}$이다($A B^{-1} - C D^{-1} = (AD - CB) B^{-1} D^{-1}$, (K3), (K12)의 (vi)).

(i) $1 \le k \le m$이면 수렴분수 (2)에 의해 $q_k > 0$, $q_{k-1} > 0$이므로 위 식과 (1)에 의해 차는 $\dfrac{p_k q_{k-1} - p_{k-1} q_k}{q_k q_{k-1}} = \dfrac{(-1)^{k+1}}{q_k q_{k-1}}$이다.

(ii) $2 \le k \le m$이면 $q_k > 0$, $q_{k-2} > 0$이므로 위 식과 (2)에 의해 차는 $\dfrac{(-1)^k a_k}{q_k q_{k-2}}$이다.

(iii) 수렴분수 (4)의 (i)에 의해 $D = t q_k + q_{k-1} > 0$이고 $[a_0; \dots, a_k, t] = \dfrac{t p_k + p_{k-1}}{D}$이다. 위 식에서 분자는
$$
\begin{aligned}
&(t p_k + p_{k-1}) q_k - p_k (t q_k + q_{k-1}) \\
&\quad = p_{k-1} q_k - p_k q_{k-1}
\end{aligned}
$$
이고, (1)에 의해 이것은 $-(-1)^{k+1} = (-1)^k$이다. 분모는 $D q_k$이다.

**(4)** 먼저 다음을 보인다. *정수 $d \ge 1$과 정수 $v$가 $dv = 1$ 또는 $dv = -1$을 만족하면 $d = 1$이다.* $v = 0$이면 $dv = 0$이어서 어긋나므로 $v \ne 0$이다. $v \ge 1$이면 순서 (11)의 (i)에 의해 $d = d \cdot 1 \le dv$이므로 $dv = 1$이어야 하고 $d \le 1$이다. $v \le -1$이면 $-v \ge 1$이고 같은 이유로 $d \le d(-v) = -(dv)$이므로 $dv = -1$이어야 하고 $d \le 1$이다. 어느 경우든 $1 \le d \le 1$이므로 $d = 1$이다.

$a_0, \dots, a_m$이 유한 단순 연분수이면 수렴분수 (5)에 의해 $p_k$, $q_k$($-1 \le k \le m$)는 정수이고 $0 \le k \le m$에서 $q_k \ge 1$이다. 또 (1)과 [[power-of-a-real-number|실수의 거듭제곱]]의 (5)에 의해 $p_k q_{k-1} - p_{k-1} q_k$는 $1$ 또는 $-1$이다.

(i) $q_k \ne 0$이므로 $\gcd(p_k, q_k)$가 정의되고, [[greatest-common-divisor|최대공약수]]의 (i)에 의해 $d = \gcd(p_k, q_k) \ge 1$이다. $d$는 공약수이므로 $p_k = ds$, $q_k = dr$인 정수 $s$, $r$가 있고, $p_k q_{k-1} - p_{k-1} q_k = d(s q_{k-1} - p_{k-1} r)$이다. 괄호 안은 정수이므로 위의 보조 사실에 의해 $d = 1$이다. 그러면 $\dfrac{p_k}{q_k}$는 $q_k \ge 1$이고 $\gcd(p_k, q_k) = 1$인 꼴이므로 유리수체 (2)의 기약분수 꼴이고, 수렴분수 (3)에 의해 그 값은 $k$번째 수렴분수이다.

(ii) $q_k \ne 0$이므로 $\gcd(q_k, q_{k-1})$가 정의된다. $p_k = 0$이고 $p_{k-1} = 0$이면 $p_k q_{k-1} - p_{k-1} q_k = 0$이어서 $\pm 1$이 아니므로, $p_k$와 $p_{k-1}$은 둘 다 $0$인 것이 아니고 $\gcd(p_k, p_{k-1})$이 정의된다. 각각을 $d$로 두고 (i)과 같이 $p_k q_{k-1} - p_{k-1} q_k$를 $d$와 정수의 곱으로 쓰면 $d = 1$이다.

**(5)** 자연수는 $1$ 이상인 정수이므로((Z1)과 순서 (10)) $1 \le k \le m$에서 $a_k \ge 1$이고, 수렴분수 (5)와 (2)에 의해 $q_k$는 정수이며 $q_{-1} = 0$, $0 \le k \le m$에서 $q_k \ge 1$이다.

(i) $q_0 = 1$이고, $q_1 = a_1 q_0 + q_{-1} = a_1 \ge 1$이다.

(ii) $1 \le k \le m$이면 $q_{k-1} \ge 0$이고 $a_k \ge 1$이므로 순서 (4)의 (iii)에 의해 $a_k q_{k-1} \ge q_{k-1}$이고, 순서 (2)의 (i)에 의해 $q_k = a_k q_{k-1} + q_{k-2} \ge q_{k-1} + q_{k-2}$이다. $2 \le k \le m$이면 $q_{k-2} \ge 1 > 0$이므로 순서 (2)의 (ii)에 의해 $q_{k-1} < q_{k-1} + q_{k-2} \le q_k$이다. 마지막 문장은 $k = 0$이면 $q_{-1} = 0 < 1 = q_0$, $k = 1$이면 (i), $k \ge 2$이면 방금 보인 것이다.

(iii) $q_k \ge k$: $k = 0$이면 $q_0 = 1 \ge 0$, $k = 1$이면 $q_1 \ge 1$이다. $2 \le k \le m$이고 $q_{k-1} \ge k - 1$이면, $q_{k-2} \ge 1$이므로 (ii)에 의해 $q_k \ge q_{k-1} + q_{k-2} \ge (k - 1) + 1 = k$이다. 이것을 $k$에 대한 귀납으로 쓴다.

$q_k \ge F_{k+1}$: $0 \le k \le m$에서 "$q_{k-1} \ge F_k$이고 $q_k \ge F_{k+1}$"을 $k$에 대한 귀납으로 보인다. [[fibonacci-numbers|피보나치 수]]의 (1)에 의해 $F_0 = 0$, $F_1 = 1$이므로 $k = 0$이면 $q_{-1} = 0 = F_0$, $q_0 = 1 = F_1$이다. $k + 1 \le m$이고 $k$에서 성립하면, (ii)에 의해 $q_{k+1} \ge q_k + q_{k-1} \ge F_{k+1} + F_k = F_{k+2}$이다(순서 (2)의 (iii)과 피보나치 수의 정의). 정수의 부등식은 순서 (10)에 의해 실수의 부등식으로 읽는다.

**(6)** 수렴분수 (6)에 의해 무한 열의 $p_k$, $q_k$($-1 \le k \le m$)는 유한 연분수 $a_0, \dots, a_m$의 것과 같다. 주어진 $k$에 대하여 $m = k$로 잡아 (1)–(5)를 쓰면 된다. $\blacksquare$
:::

## 예시와 반례

:::example[$[1; 4, 2, 3]$의 행렬식 항등식]
$p_{-1}, p_0, p_1, p_2, p_3 = 1, 1, 5, 11, 38$이고 $q_{-1}, q_0, q_1, q_2, q_3 = 0, 1, 4, 9, 31$입니다. (1)을 $k = 3$에서 보면
$$
\begin{aligned}
&p_3 q_2 - p_2 q_3 \\
&\quad = 38 \cdot 9 - 11 \cdot 31 \\
&\quad = 342 - 341 = 1 = (-1)^4
\end{aligned}
$$
이고, (2)를 $k = 3$에서 보면 $p_3 q_1 - p_1 q_3 = 38 \cdot 4 - 5 \cdot 31 = 152 - 155 = -3 = (-1)^3 a_3$입니다. (3)의 (i)에 의해 $\dfrac{38}{31} - \dfrac{11}{9} = \dfrac{1}{279}$이고, (4)에 의해 $\dfrac{38}{31}$은 기약분수 꼴입니다. 분모 $1, 4, 9, 31$은 (5)대로 증가하고 $F_1, F_2, F_3, F_4 = 1, 1, 2, 3$ 이상입니다.
:::

:::example[모든 항이 $1$인 $[1; 1, 1, 1, 1]$의 분모]
$q_{-1}, q_0, q_1, \dots, q_4 = 0, 1, 1, 2, 3, 5$입니다. 모든 항이 $1$이면 $q_k = q_{k-1} + q_{k-2}$이므로 (5)의 (iii)의 $q_k \ge F_{k+1}$이 등호로 성립합니다. $q_0 = q_1 = 1$이므로 (5)의 (ii)의 엄격한 증가 $q_{k-1} < q_k$는 $k \ge 2$에서만 성립합니다.
:::

:::counterexample[단순 연분수가 아닌 $[1; \tfrac{1}{2}, 2]$의 분자와 분모]
(4)는 단순 연분수에서만 성립합니다. $[1; \tfrac{1}{2}, 2]$의 점화식을 계산하면 $p_{-1}, p_0, p_1, p_2 = 1, 1, \tfrac{3}{2}, 4$, $q_{-1}, q_0, q_1, q_2 = 0, 1, \tfrac{1}{2}, 2$입니다. $p_2 = 4$, $q_2 = 2$는 정수이지만 $\gcd(4, 2) = 2$이므로 $\tfrac{4}{2}$는 기약분수 꼴이 아닙니다. (1)은 성립합니다. $p_2 q_1 - p_1 q_2 = 4 \cdot \tfrac{1}{2} - \tfrac{3}{2} \cdot 2 = -1 = (-1)^3$입니다. 기약성의 논법이 막히는 곳은 $p_1$, $q_1$이 정수가 아니어서 $d$의 배수로 묶은 괄호가 정수가 되지 않는 데입니다.
:::

:::counterexample[항이 $1$보다 작은 $[0; \tfrac{1}{10}, \tfrac{1}{10}]$의 분모]
(5)는 항이 자연수(따라서 $1$ 이상)라는 데 기댑니다. $[0; \tfrac{1}{10}, \tfrac{1}{10}]$에서는 $q_0 = 1$, $q_1 = \tfrac{1}{10}$, $q_2 = \tfrac{1}{10} \cdot \tfrac{1}{10} + 1 = \tfrac{101}{100}$이므로 $q_1 < q_0$이고 $q_1 < 1 = F_2$입니다.
:::

## 확인 질문

:::check[$38x - 7y = 1$인 정수 $x$, $y$를 하나 구하면?]
$\dfrac{38}{7} = 5 + \dfrac{3}{7}$, $\dfrac{7}{3} = 2 + \dfrac{1}{3}$이므로 $\dfrac{38}{7} = [5; 2, 3]$입니다. $p_{-1}, p_0, p_1, p_2 = 1, 5, 11, 38$, $q_{-1}, q_0, q_1, q_2 = 0, 1, 2, 7$이고 (1)에 의해 $p_2 q_1 - p_1 q_2 = 38 \cdot 2 - 11 \cdot 7 = (-1)^3 = -1$입니다. 양변에 $-1$을 곱하면 $38 \cdot (-2) - 7 \cdot (-11) = 1$이므로 $x = -2$, $y = -11$이 한 해입니다.
:::

:::check[단순 연분수에서 $q_4$는 적어도 얼마인가?]
(5)의 (iii)에 의해 $q_4 \ge 4$이고 $q_4 \ge F_5 = 5$이므로 $q_4 \ge 5$입니다. 모든 항이 $1$인 $[1; 1, 1, 1, 1]$에서 $q_4 = 5$이므로 이 어림은 더 좋게 할 수 없습니다.
:::
