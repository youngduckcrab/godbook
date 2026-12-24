---
title: 유클리드 호제법의 걸음 수
title_en: Number of Steps of the Euclidean Algorithm
aliases: [라메의 정리, 유클리드 호제법의 나눗셈 횟수, 걸음 수, Lamé's theorem, number of division steps]
kind: theorem
field: number-theory
msc: ["11A05", "11Y16"]
level: undergrad
summary: 유클리드 호제법이 나눗셈을 하는 횟수를 걸음 수라 하고 피보나치 수로 어림한다. 걸음 수가 k 이면 나누는 수 b 는 피보나치 수 F_{k+1} 이상이고, 이웃한 두 피보나치 수에서 이 어림이 등호로 성립한다. 따라서 b 가 2 의 r + 1 제곱보다 작으면 걸음 수는 2r + 1 이하이다.
requires: [euclidean-algorithm, division-theorem, fibonacci-numbers, prime-number, well-ordering-principle, prime-power-divisors, mathematical-induction, double-and-add]
proof: full
sources:
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "1.5.1절 The gcd algorithm by Euclid, Theorem 1.10 과 그 증명의 'Finite number of steps', p.11; Lemma 1.4, p.12; Corollary 1.1, p.13"
    checked: original
    note: "(2)의 두 부등식은 출처 Corollary 1.1 의 증명(p.13)에 있는 'for an n step division a ≥ F_{n+2} and b ≥ F_{n+1}' 과 같은 내용이고, 출처는 이 문장에 까닭을 붙이지 않는다. 출처 Lemma 1.4 (a)는 나눗셈 횟수가 가장 큰 것이 피보나치 수에서라고 적고, 그 증명(p.12)은 a = F_n, b = F_{n−1} 에서 몫이 모두 1 인 나눗셈을 F_2 = F_1 + F_0 까지 이어 횟수를 n − 1 로 센 뒤, 같은 증명의 끝(p.13)에서는 n − 2 로 센다. 이 항목의 (3)은 F_2 = 1 로 나누는 걸음이 마지막이므로 F_n, F_{n−1} 에서 걸음 수가 n − 2 이다. 출처 Lemma 1.4 (b)와 Corollary 1.1 은 횟수를 황금비 φ 의 로그로 어림한다. (4)는 황금비 대신 F_{2j+1} ≥ 2^j 로 어림한 것이다. 출처 Theorem 1.10 의 증명(p.11)은 나머지가 줄어드는 것에서 횟수가 |b| 를 넘지 않는다는 어림을 얻는다. 이 항목의 증명은 걸음 수에 대한 귀납법으로 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
정수 $a$와 자연수 $b$를 입력으로 하는 [[euclidean-algorithm|유클리드 호제법]]에서 2단계(나눗셈)를 한 번 하는 것을 한 **걸음**이라 하고, 끝날 때까지 한 걸음의 개수를 입력 $a$, $b$의 **걸음 수**(number of steps)라 한다. 호제법의 (나)에 의해 절차는 유한 번에 끝나고, [[division-theorem|나눗셈 정리]]에 의해 몫과 나머지가 하나로 정해지므로 걸음 수는 $a$, $b$로 정해지는 자연수이다. $F_n$은 [[fibonacci-numbers|피보나치 수]]이고, 정수의 거듭제곱 $2^r$($2^0 = 1$)은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. $k$는 입력 $a$, $b$의 걸음 수라 하자.

1. (되풀이) $a = qb + r$, $0 \le r < b$라 하자.
   - (i) $k = 1$인 것은 정확히 $r = 0$, 곧 $b \mid a$일 때이다.
   - (ii) $r \ne 0$이면 $k$는 입력 $b$, $r$의 걸음 수보다 $1$ 크다. 특히 $0 < a < b$이면 $q = 0$, $r = a$이고, $k$는 입력 $b$, $a$의 걸음 수보다 $1$ 크다.
2. (라메의 어림) $b \ge F_{k+1}$이다. $a > b$이면 $a \ge F_{k+2}$이다.
3. (등호가 되는 입력) $j$가 자연수이면 입력 $F_{j+2}$, $F_{j+1}$의 걸음 수는 정확히 $j$이다.
4. ($2$의 거듭제곱으로 재기) $r$이 $0$ 이상인 정수이고 $b < 2^{r+1}$이면 $k \le 2r + 1$이다.
:::

:::english
For an integer $a$ and a natural number $b$ as input of the Euclidean algorithm, performing step 2 (the division) once is called one **step**, and the number of steps performed until the algorithm ends is called the **number of steps** for the input $a$, $b$. By (b) of the entry on the Euclidean algorithm the procedure ends after finitely many operations, and by the division theorem the quotient and the remainder are uniquely determined, so the number of steps is a natural number determined by $a$ and $b$. The $F_n$ are the Fibonacci numbers, and the integer power $2^r$ ($2^0 = 1$) is that of the entry on prime powers and their divisors. Let $k$ be the number of steps for the input $a$, $b$.

1. (Recursion) Let $a = qb + r$, $0 \le r < b$.
   - (i) We have $k = 1$ exactly when $r = 0$, that is, when $b \mid a$.
   - (ii) If $r \ne 0$, then $k$ is one more than the number of steps for the input $b$, $r$. In particular, if $0 < a < b$, then $q = 0$, $r = a$, and $k$ is one more than the number of steps for the input $b$, $a$.
2. (Lamé's estimate) We have $b \ge F_{k+1}$. If $a > b$, then $a \ge F_{k+2}$.
3. (Inputs with equality) If $j$ is a natural number, then the number of steps for the input $F_{j+2}$, $F_{j+1}$ is exactly $j$.
4. (Measuring by powers of $2$) If $r \ge 0$ is an integer and $b < 2^{r+1}$, then $k \le 2r + 1$.
:::

## 직관

호제법이 오래 걸리려면 나머지가 천천히 줄어야 합니다. $a > b$일 때 몫은 적어도 $1$이므로 $a$는 적어도 $b + r$입니다. 곧 나타나는 수를 뒤에서부터 읽으면, 앞의 수는 뒤의 두 수의 합 이상입니다. 나머지가 $0$인 마지막 걸음을 빼고 몫이 모두 $1$이면 정확히 합이 되고, $2$, $1$에서 끝나는 그런 입력에 나타나는 수가 피보나치 수입니다. (2)는 이 말을 부등식으로 적은 것이고, (3)은 그 부등식을 더 좋게 고칠 수 없다는 뜻입니다.

피보나치 수는 두 칸마다 두 배 이상이 됩니다. $F_{n+2} = F_{n+1} + F_n$이고 $F_{n+1} \ge F_n$이기 때문입니다. 그래서 걸음 수가 둘 늘 때마다 $b$의 아래 어림이 두 배가 되고, 이것이 (4)입니다. [[double-and-add|두 배와 더하기로 스칼라배 구하기]]의 (가)에 의해 자연수 $b$마다 $2^r \le b < 2^{r+1}$인 $r$이 있고 $r + 1$은 $b$의 이진 자릿수입니다. 따라서 걸음 수는 $b$의 이진 자릿수의 두 배보다 작습니다.

(2)의 둘째 부등식에서 $a > b$라는 가정은 첫 몫이 $1$ 이상이라는 데 쓰입니다. $a < b$이면 첫 걸음은 두 수의 자리를 바꿀 뿐이고, $a$가 작아도 걸음 수가 하나 더 붙습니다.

## 증명

:::idea
걸음 수에 대한 귀납법으로 (2)의 두 부등식을 함께 보인다. 한 걸음 뒤의 입력 $b$, $r$은 언제나 $b > r$이므로 귀납 가정의 두 부등식을 모두 쓸 수 있고, $a \ge b + r$에서 피보나치 수의 점화식이 나온다.
:::

:::hint
$r \ne 0$이면 입력 $b$, $r$의 걸음 수는 $k - 1$이고 $b > r$이다. 이때 $r$과 $b$의 아래 어림은 무엇인가?
:::

:::hint
(4)는 (2)의 $b \ge F_{k+1}$에 $F_{2j+1} \ge 2^j$를 쓴다.
:::

:::proof
(Z1), (Z3)은 [[prime-number|소수]]의 진술, (Z5)–(Z7)은 [[well-ordering-principle|정렬 원리]]의 진술의 것이다. "피보나치의 ($n$)"은 [[fibonacci-numbers|피보나치 수]]의 ($n$)이다. 피보나치의 (1)에 의해 $F_1 = F_2 = 1$, $F_3 = 2$이다.

**(1)** 첫 걸음에서 얻는 나머지가 $r$이다. $r = 0$이면 호제법의 3단계에서 끝나므로 $k = 1$이다. $r \ne 0$이면 4단계에서 입력이 $b$, $r$인 절차로 이어지고, 그 절차는 적어도 한 걸음을 한다. 따라서 $k$는 입력 $b$, $r$의 걸음 수에 $1$을 더한 것이고 $k \ge 2$이다. $r = 0$이면 $a = qb$이므로 $b \mid a$이고, 거꾸로 $a = cb$인 정수 $c$가 있으면 $a = cb + 0$이므로 나눗셈 정리의 유일성에 의해 $r = 0$이다. $0 < a < b$이면 $a = 0 \cdot b + a$이고 $0 \le a < b$이므로 같은 유일성에 의해 $q = 0$, $r = a$이다. $a \ne 0$이므로 마지막 문장은 (ii)의 첫 문장의 경우이다.

**(2)** 자연수 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 "걸음 수가 $k$인 모든 정수 $a$와 자연수 $b$에서 $b \ge F_{k+1}$이고, $a > b$이면 $a \ge F_{k+2}$이다"를 보인다.

$k = 1$이면 $b \ge 1 = F_2$이고, $a > b$이면 (Z1)에 의해 $a \ge b + 1 \ge 2 = F_3$이다.

$k$에서 참이라 하고 $a$, $b$의 걸음 수가 $k + 1$이라 하자. $a = qb + r$, $0 \le r < b$로 쓴다. $k + 1 \ne 1$이므로 (1)에 의해 $r \ne 0$이고 입력 $b$, $r$의 걸음 수는 $k$이다. $b > r$이므로 귀납 가정에 의해 $r \ge F_{k+1}$이고 $b \ge F_{k+2}$이다. 둘째 부등식이 $k + 1$일 때의 첫 부등식이다. 이제 $a > b$라 하자. $q \le 0$이면 (Z3)에 의해 $qb \le 0$이고 $a \le r < b$가 되어 $a > b$와 함께 성립하지 않는다. 따라서 (Z1)에 의해 $q \ge 1$이고 $qb \ge b$이므로
$$
\begin{aligned}
a &= qb + r \ge b + r \\
&\ge F_{k+2} + F_{k+1} = F_{k+3}
\end{aligned}
$$
이다. 이것이 $k + 1$일 때의 둘째 부등식이다.

**(3)** $j$에 대한 귀납법으로 보인다. $j = 1$이면 입력은 $F_3 = 2$, $F_2 = 1$이고 $2 = 2 \cdot 1 + 0$이므로 (1)에 의해 걸음 수는 $1$이다. $j$에서 참이라 하자. $F_{j+3} = 1 \cdot F_{j+2} + F_{j+1}$이고, $j \ge 1$이므로 피보나치의 (2)에 의해 $0 < F_{j+1} < F_{j+2}$이다. 나눗셈 정리의 유일성에 의해 $F_{j+3}$을 $F_{j+2}$로 나눈 나머지는 $F_{j+1} \ne 0$이다. (1)에 의해 입력 $F_{j+3}$, $F_{j+2}$의 걸음 수는 입력 $F_{j+2}$, $F_{j+1}$의 걸음 수 $j$보다 $1$ 크다. 곧 $j + 1$이다.

**(4)** 먼저 $0$ 이상인 모든 정수 $j$에서 $F_{2j+1} \ge 2^j$임을 $j$에 대한 귀납법으로 보인다. $j = 0$이면 $F_1 = 1 = 2^0$이다. $j$에서 참이면, 피보나치의 (2)에 의해 $F_{2j+2} \ge F_{2j+1}$이므로
$$
\begin{aligned}
F_{2j+3} &= F_{2j+2} + F_{2j+1} \\
&\ge 2 F_{2j+1} \ge 2 \cdot 2^j = 2^{j+1}
\end{aligned}
$$
이다.

이제 $b < 2^{r+1}$인데 $k \ge 2r + 2$라 하자. 그러면 $k + 1 \ge 2r + 3$이고, 피보나치의 (2)에 의해 피보나치 수는 번호가 커질 때 작아지지 않으므로 (2)에 의해 $b \ge F_{k+1} \ge F_{2r+3} \ge 2^{r+1}$이다. 이것은 $b < 2^{r+1}$과 함께 성립하지 않는다. 따라서 $k < 2r + 2$이고 (Z1)에 의해 $k \le 2r + 1$이다.
:::

## 예시와 반례

:::example[입력 $100$, $37$]
나눗셈을 차례로 하면
$$
\begin{aligned}
100 &= 2 \cdot 37 + 26, \\
37 &= 1 \cdot 26 + 11, \\
26 &= 2 \cdot 11 + 4, \\
11 &= 2 \cdot 4 + 3, \\
4 &= 1 \cdot 3 + 1, \\
3 &= 3 \cdot 1 + 0
\end{aligned}
$$
이므로 걸음 수는 $6$입니다. (2)는 $37 \ge F_7 = 13$과 $100 \ge F_8 = 21$을 말하고, $37 < 64 = 2^6$이므로 (4)는 걸음 수가 $2 \cdot 5 + 1 = 11$ 이하라고 말합니다. 어림은 가장 오래 걸리는 입력에 맞춘 것이어서 이 입력에서는 여유가 있습니다.
:::

:::example[입력 $8$, $5$]
$8 = F_6$, $5 = F_5$이므로 (3)에 의해 걸음 수는 $4$입니다. 실제로 $8 = 5 + 3$, $5 = 3 + 2$, $3 = 2 + 1$, $2 = 2 \cdot 1 + 0$입니다. 마지막 걸음의 몫만 $2$이고 나머지는 모두 $1$입니다.
:::

:::counterexample[$a < b$인 입력 $3$, $5$]
$3 = 0 \cdot 5 + 3$으로 시작해 $5 = 3 + 2$, $3 = 2 + 1$, $2 = 2 \cdot 1 + 0$으로 끝나므로 걸음 수는 $k = 4$입니다. $b = 5 = F_5$이어서 (2)의 첫 부등식은 등호로 성립하지만, $a = 3 < 8 = F_6$이므로 둘째 부등식의 결론은 성립하지 않습니다. $a > b$라는 가정이 필요합니다.
:::

:::counterexample[큰 수로 나누어도 한 걸음에 끝나는 입력]
$b$가 어떤 자연수이든 입력 $b$, $b$의 걸음 수는 $1$입니다. (2)는 걸음 수가 크면 $b$가 크다는 말이고, $b$가 크면 걸음 수가 크다는 말이 아닙니다.
:::

## 확인 질문

:::check[$b \le 100$이면 걸음 수는 얼마까지 될 수 있습니까?]
$10$까지입니다. 피보나치 수의 (1)에서 $F_9 = 34$, $F_{10} = 55$이므로 $F_{11} = 89$, $F_{12} = 144$입니다. 걸음 수 $k$가 $11$ 이상이면 (2)에 의해 $b \ge F_{k+1} \ge F_{12} = 144$이므로 $b \le 100$일 수 없습니다. 입력 $144$, $89$는 (3)에 의해 걸음 수가 정확히 $10$입니다.
:::

:::check[$a$와 $b$에 같은 자연수 $c$를 곱하면 걸음 수는 어떻게 됩니까?]
그대로입니다. $a = qb + r$, $0 \le r < b$이면 $ca = q(cb) + cr$이고 $0 \le cr < cb$이므로, 나눗셈 정리의 유일성에 의해 $ca$를 $cb$로 나눈 몫은 $q$이고 나머지는 $cr$입니다. $cr = 0$인 것은 정확히 $r = 0$일 때입니다. 그래서 두 절차는 나타나는 수가 모두 $c$배라는 것만 다르고 같은 걸음에서 끝납니다.
:::
