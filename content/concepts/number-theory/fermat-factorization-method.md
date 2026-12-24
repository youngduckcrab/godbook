---
title: 페르마의 인수분해 방법
title_en: Fermat's Factorization Method
aliases: [페르마 인수분해, 페르마 인수분해법, 제곱의 차로 인수분해하기, Fermat factorization, Fermat factorization method, Fermat's method]
kind: method
field: number-theory
msc: ["11Y05", "11A51"]
level: undergrad
summary: 홀수 n 을 두 제곱수의 차 t² − s² 으로 나타내면 n = (t − s)(t + s) 이다. t 를 t² ≥ n 인 가장 작은 자연수부터 하나씩 늘리며 t² − n 이 제곱수인지 보는 절차이다. 처음 찾는 t 가 제곱이 n 이하인 가장 큰 약수를 준다는 것과, 제곱수인지 보는 횟수가 그 약수로 정해진다는 것을 보인다.
requires: [prime-number, divisibility, even-and-odd, integer-cancellation, well-ordering-principle, injective-surjective-bijective, perfect-power-test, prime-power-divisors]
sources:
  - ref: stein-elementary-number-theory
    loc: "3.4.2절 When p and q are Close, pp.62–63; Example 3.4.3, pp.62–63; SAGE Example 3.4.4, p.63; 3.5절, Exercise 3.7 (b), p.68"
    checked: original
    note: "출처는 n = pq(p > q)를 두 제곱수의 차 ((p + q)/2)^2 − ((p − q)/2)^2 으로 쓰고, t 를 ⌈√n⌉ 부터 하나씩 늘려 t^2 − n 이 제곱수 s^2 이 될 때까지 시도한 뒤 p = t + s, q = t − s 를 얻는다. 출처의 ⌈√n⌉ 은 이 항목의 t_0 과 같은 수이다. 출처는 n 을 두 소수의 곱으로 두고 p 와 q 가 가까울 때를 말한다. 이 항목은 n 을 아무 홀수인 자연수로 두고, (가)의 전단사와 (다)의 '처음 찾는 쌍이 가장 가까운 쌍'을 진술한다. SAGE Example 3.4.4는 같은 절차를 프로그램으로 적고, 2^128 다음의 이웃한 두 소수의 곱을 인수분해한다. Exercise 3.7 (b)는 이 방법으로 주어진 수를 인수분해하게 한다."
  - ref: elia-continued-fractions-and-factoring
    loc: "3 Factorization, 넷째 항목, p.5"
    checked: original
    note: "출처는 두 수의 제곱이 법 N 으로 같을 때 gcd 로 N 의 인수를 얻는 것을 'an implementation of an old idea of Fermat's' 라고 부른다."
  - ref: judson-abstract-algebra
    loc: "7.5절 Additional Exercises: Primality and Factoring, 연습문제 1, p.88"
    checked: original
    note: "연습문제 1은 이 방법을 'Fermat’s factorization algorithm' 이라 부른다. (a)는 홀수인 합성수 n = ab 가 두 제곱수의 차 x^2 − y^2 = (x − y)(x + y) 라는 것을 보이게 하고, 이것이 (가)의 한 방향이다. (b)는 x 를 √n 이상인 가장 작은 정수에서 시작해, x^2 − y^2 이 n 보다 크면 y 를 하나 늘리고 n 보다 작으면 x 를 하나 늘리고 y 를 1 로 되돌리는 절차를 프로그램으로 적게 한다. 이 항목의 절차는 y 를 하나씩 늘리는 대신 t^2 − n 이 제곱수인지 본다. (b)는 또 나누어 보기와 빠르기를 견주게 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$이 홀수인 자연수라 하자. 소수와 양의 약수, 합성수는 [[prime-number|소수]]의 것이고, $a \mid b$는 [[divisibility|나누어떨어짐]]의 것이다. 정수의 거듭제곱 $a^2 = aa$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 이 항목에서 $n$의 **인수 짝**은 $d \le e$이고 $de = n$인 자연수의 순서쌍 $(d, e)$이고, $n$의 **제곱의 차 표현**은 $t \ge 1$, $s \ge 0$이고 $t^2 - s^2 = n$인 정수의 순서쌍 $(t, s)$이다.

**페르마의 인수분해 방법**(Fermat's factorization method)은 다음 절차이다.

1. (입력) 홀수인 자연수 $n$을 받는다.
2. (시작) $n \le t^2$인 자연수 $t$ 가운데 가장 작은 것을 $t_0$이라 한다.
3. (되풀이) $t = t_0, t_0 + 1, t_0 + 2, \dots$에서 차례로 $r = t^2 - n$을 구하고 $r$가 $0$ 이상인 정수의 제곱인지 본다. $r = 0$이면 $r = 0^2$이다. $r \ge 1$이면 [[perfect-power-test|완전 거듭제곱의 판정]]의 (2)의 $w$를 $k = 2$로 구하고, $r$가 제곱인 것은 정확히 $w^2 = r$일 때이다. 제곱이면 $s^2 = r$인 $0$ 이상인 정수 $s$로 $(t - s, t + s)$를 출력하고 끝낸다.

이 절차는 다음 성질을 가진다.

- (가) (인수 짝과 제곱의 차) $(d, e)$가 $n$의 인수 짝이면 $d$와 $e$는 홀수이고, $2t = d + e$, $2s = e - d$인 정수 $t$, $s$가 하나씩 있으며 $(t, s)$는 $n$의 제곱의 차 표현이다. 이렇게 인수 짝에 제곱의 차 표현을 대응시키는 함수는 전단사이고, 그 역은 $(t, s)$를 $(t - s, t + s)$로 보낸다.
- (나) (끝남) $n$의 제곱의 차 표현 $(t, s)$에서 $t \ge t_0$이다. 절차는 $n$의 제곱의 차 표현의 $t$ 가운데 가장 작은 것에서 끝나고, 그 $t$는 $2t \le n + 1$을 만족한다. 출력 $(t - s, t + s)$는 $n$의 인수 짝이다.
- (다) (가장 가까운 약수) 출력이 $(d, e)$이면 $d$는 $d^2 \le n$인 $n$의 양의 약수 가운데 가장 큰 것이다. 따라서 $n \ge 3$이고 $d = 1$이면 $n$은 소수이고, $n$이 합성수이면 $1 < d \le e < n$이다.
- (라) (제곱인지 보는 횟수) 출력이 $(d, e)$이고 $2t = d + e$이면, 3단계에서 제곱인지 보는 수는 정확히 $t - t_0 + 1$개이다. $n$이 어떤 자연수의 제곱이면 그 개수는 $1$이고 출력의 두 수는 같다.
:::

:::english
Let $n$ be an odd natural number. Primes, positive divisors and composite numbers are those of the entry on prime numbers, $a \mid b$ is that of the entry on divisibility, and the integer power $a^2 = aa$ is that of the entry on prime powers and their divisors. In this entry a **factor pair** of $n$ is an ordered pair $(d, e)$ of natural numbers with $d \le e$ and $de = n$, and a **difference-of-squares representation** of $n$ is an ordered pair $(t, s)$ of integers with $t \ge 1$, $s \ge 0$ and $t^2 - s^2 = n$.

**Fermat's factorization method** is the following procedure.

1. (Input) Take an odd natural number $n$.
2. (Start) Let $t_0$ be the least natural number $t$ with $n \le t^2$.
3. (Loop) For $t = t_0, t_0 + 1, t_0 + 2, \dots$ in turn, compute $r = t^2 - n$ and check whether $r$ is the square of an integer $\ge 0$. If $r = 0$, then $r = 0^2$. If $r \ge 1$, compute $w$ of (2) of the entry on the perfect power test with $k = 2$; then $r$ is a square exactly when $w^2 = r$. If it is a square, output $(t - s, t + s)$ with the integer $s \ge 0$ such that $s^2 = r$, and stop.

This procedure has the following properties.

- (a) (Factor pairs and differences of squares) If $(d, e)$ is a factor pair of $n$, then $d$ and $e$ are odd, there are unique integers $t$, $s$ with $2t = d + e$ and $2s = e - d$, and $(t, s)$ is a difference-of-squares representation of $n$. The function assigning this representation to a factor pair is a bijection, and its inverse sends $(t, s)$ to $(t - s, t + s)$.
- (b) (Termination) Every difference-of-squares representation $(t, s)$ of $n$ has $t \ge t_0$. The procedure stops at the least $t$ occurring in a difference-of-squares representation of $n$, and this $t$ satisfies $2t \le n + 1$. The output $(t - s, t + s)$ is a factor pair of $n$.
- (c) (The closest divisor) If the output is $(d, e)$, then $d$ is the largest positive divisor of $n$ with $d^2 \le n$. Hence if $n \ge 3$ and $d = 1$, then $n$ is prime, and if $n$ is composite, then $1 < d \le e < n$.
- (d) (Number of squareness checks) If the output is $(d, e)$ and $2t = d + e$, then exactly $t - t_0 + 1$ numbers are checked for being squares in step 3. If $n$ is the square of a natural number, this number is $1$ and the two output numbers are equal.
:::

## 직관

$t$와 $s$를 정수라 하면 $t^2 - s^2 = (t - s)(t + s)$입니다. 그래서 $n$을 두 제곱수의 차로 쓰는 것은 $n$을 두 수의 곱으로 쓰는 것과 같은 일입니다. 홀수끼리 곱한 $n$이면 두 인수의 평균 $t$와 반차 $s$가 모두 정수이므로 이 대응이 거꾸로도 됩니다((가)). $n$이 $2$로 한 번만 나누어지는 짝수이면 두 인수의 홀짝이 달라서 평균이 정수가 되지 않습니다.

두 인수 $d \le e$의 곱이 $n$으로 정해져 있으면, 두 인수가 서로 가까울수록 평균 $t$가 작습니다((다)의 증명). 가장 작은 경우는 $d = e$로 $t^2 = n$일 때이고, 그래서 $t$는 $t^2 \ge n$인 가장 작은 수 $t_0$에서 시작합니다. 실수의 말로는 $t_0$은 $\sqrt{n}$ 이상인 가장 작은 정수입니다. 출처는 이것을 두 소인수가 가까운 수를 인수분해하는 방법으로 소개합니다. (라)가 말하듯 두 인수가 멀면 $t$를 오래 늘려야 하고, 소수에서는 $2t = n + 1$까지 갑니다.

## 왜 올바른가

(Z1)–(Z3)은 [[prime-number|소수]]의 진술, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술의 것입니다. $0 \le a < b$인 정수 $a$, $b$에서 $a^2 < b^2$입니다. $a = 0$이면 (Z1)에 의해 $b \ge 1$이고 (Z3)에 의해 $b^2 \ge b \ge 1$이므로 $a^2 = 0 < b^2$이고, $a > 0$이면 (Z3)에 의해 $a^2 \le ab$이며, (Z1)에 의해 $a + 1 \le b$이므로 (Z3)에 의해 $ab + b \le b^2$이고 $ab < b^2$입니다. 따라서 (Z5)에 의해 $0 \le a$, $0 \le b$이면 $a^2 = b^2$인 것은 정확히 $a = b$일 때이고 $a^2 < b^2$인 것은 정확히 $a < b$일 때입니다. 이 사실을 "제곱의 순서"라 부르며 씁니다.

**2단계가 뜻을 가집니다.** $n \ge 1$이므로 $n \le n \cdot n = n^2$이고, $n \le t^2$인 자연수 $t$의 집합은 공집합이 아닙니다. 정렬 원리의 2에 의해 가장 작은 원소 $t_0$이 있습니다. 3단계의 $t \ge t_0$에서는 제곱의 순서에 의해 $t^2 \ge t_0^2 \ge n$이므로 $r \ge 0$입니다. $r$가 제곱이면 $s^2 = r$인 $s \ge 0$은 제곱의 순서에 의해 하나뿐입니다. $r \ge 1$일 때 완전 거듭제곱의 판정의 (2)에 의해 $r$가 자연수의 제곱인 것은 정확히 $w^2 = r$일 때이고, $0^2 = 0 \ne r$이므로 이것이 $0$ 이상인 정수의 제곱인 것과 같습니다.

**(가) 인수 짝과 제곱의 차.** $(d, e)$가 인수 짝이라 합시다. $d$가 짝수이면 $d = 2a$이고 $n = 2(ae)$가 짝수가 되어 $n$이 홀수라는 것과 어긋납니다([[even-and-odd|짝수와 홀수]]의 둘째 받아들인 사실). 따라서 $d$는 홀수이고, $e$도 그렇습니다. $d = 2a + 1$, $e = 2b + 1$이면 $d + e = 2(a + b + 1)$, $e - d = 2(b - a)$이므로 $t = a + b + 1$, $s = b - a$가 $2t = d + e$, $2s = e - d$를 만족합니다. 그런 $t$, $s$는 [[integer-cancellation|정수의 소거법칙]]의 2에 의해 하나뿐입니다. $d \ge 1$, $e \ge 1$이므로 $2t \ge 2$이고 $t \ge 1$입니다. $d \le e$이므로 $2s \ge 0$이고 $s \ge 0$입니다. 또
$$
\begin{aligned}
4(t^2 - s^2) &= (2t)^2 - (2s)^2 \\
&= (d + e)^2 - (e - d)^2 \\
&= 4de = 4n
\end{aligned}
$$
이므로 소거법칙에 의해 $t^2 - s^2 = n$입니다.

거꾸로 $(t, s)$가 제곱의 차 표현이면 $d = t - s$, $e = t + s$로 둡시다. $de = t^2 - s^2 = n$입니다. $e \ge t \ge 1$이고, $d \le 0$이면 (Z2)에 의해 $de \le 0$이 되어 $n \ge 1$과 어긋나므로 $d \ge 1$입니다. $s \ge 0$이므로 $d \le e$입니다. 따라서 $(d, e)$는 인수 짝입니다. 두 대응을 차례로 하면 $(d, e)$에서 $2t - 2s = 2d$, $2t + 2s = 2e$를 거쳐 $(d, e)$로 돌아오고, $(t, s)$에서 $(t - s) + (t + s) = 2t$, $(t + s) - (t - s) = 2s$를 거쳐 $(t, s)$로 돌아옵니다. 따라서 두 함수는 서로의 역이고 [[injective-surjective-bijective|전단사]]입니다.

**(나) 끝남.** 제곱의 차 표현 $(t, s)$에서 $t^2 = n + s^2 \ge n$이고 $t \ge 1$이므로 $t_0$의 정의에 의해 $t \ge t_0$입니다. $(1, n)$은 인수 짝이므로 (가)에 의해 $2t^* = n + 1$인 $t^*$가 어떤 제곱의 차 표현의 첫 성분입니다. 따라서 제곱의 차 표현의 첫 성분 전체의 집합은 공집합이 아니고 $t_0$ 이상이며, 정렬 원리의 2에 의해 가장 작은 원소 $t_1 \le t^*$를 갖습니다. 3단계는 $t_0 \le t < t_1$에서 멈추지 않습니다. 그런 $t$에서 $r$가 제곱 $s^2$이면 $(t, s)$가 제곱의 차 표현이 되어 $t_1$이 가장 작다는 것과 어긋나기 때문입니다. $t = t_1$에서는 $r$가 제곱이므로 멈춥니다. 따라서 절차는 $t_1$에서 끝나고 $2t_1 \le 2t^* = n + 1$입니다. 출력은 (가)의 역의 값이므로 인수 짝입니다.

**(다) 가장 가까운 약수.** 먼저 인수 짝 $(d, e)$, $(d', e')$에서 $d < d'$이면 $d + e > d' + e'$임을 보입니다. $de = n = d'e'$이므로 $(e - e')d = de - de' = d'e' - de' = e'(d' - d)$입니다. $d' \le e'$이고 $d < d'$이므로 (Z1)에 의해 $e' \ge d + 1$이고, $d' - d \ge 1$이므로 (Z3)에 의해 $e'(d' - d) \ge (d + 1)(d' - d) = d(d' - d) + (d' - d) > d(d' - d)$입니다. 따라서 $(e - e')d > d(d' - d)$이고, $d \ge 1$이므로 $e - e' > d' - d$입니다(그렇지 않으면 (Z3)에 의해 $(e - e')d \le (d' - d)d$). 정리하면 $d + e > d' + e'$입니다.

(나)에 의해 출력 $(d, e)$의 $t = t_1$은 제곱의 차 표현의 첫 성분 가운데 가장 작고, (가)의 전단사에 의해 $d + e$는 인수 짝 전체에서 $d + e$의 가장 작은 값입니다. 앞 문단에 의해 $d$는 인수 짝의 첫 성분 가운데 가장 큽니다. $n$의 양의 약수 $c$에 대하여 $n = ce$인 자연수 $e$를 잡으면, $(c, e)$가 인수 짝인 것은 정확히 $c \le e$일 때이고, 이것은 제곱의 순서에 의해 $c^2 \le ce = n$인 것과 같습니다($c \le e$이면 $c^2 \le ce$이고, $c > e$이면 $c^2 > ce$). 따라서 $d$는 $d^2 \le n$인 $n$의 양의 약수 가운데 가장 큽니다.

$n$이 합성수이면 $1 < a < n$인 약수 $a$가 있고 $n = ab$입니다. $a$와 $b$ 가운데 작은 쪽 $c$는 $c^2 \le ab = n$을 만족하고 $c > 1$입니다($b = 1$이면 $a = n$이 되어 어긋납니다). 따라서 $d \ge c > 1$이고 $e = n$이면 $d = 1$이 되므로 $e < n$입니다. $n \ge 3$이고 $d = 1$이면 $n$은 합성수가 아니고 $n \ne 1$이므로 소수입니다.

**(라) 제곱인지 보는 횟수.** (나)에 의해 3단계는 $t = t_0, t_0 + 1, \dots, t_1$에서 한 번씩 제곱인지 보고, 그 개수는 $t_1 - t_0 + 1$입니다. 출력 $(d, e)$에 대하여 (가)의 $t$는 $t_1$입니다. $n = m^2$이면 $m^2 = n$이므로 $t_0 \le m$이고, $t < m$이면 $t^2 < m^2 = n$이므로 $t_0 = m$입니다. $t_0^2 - n = 0 = 0^2$이므로 $t_0$에서 $s = 0$으로 끝나고 출력은 $(m, m)$입니다.

## 예시와 반례

:::example[$n = 8051$]
$89^2 = 7921 < 8051 \le 8100 = 90^2$이므로 $t_0 = 90$입니다. $90^2 - 8051 = 49 = 7^2$이므로 첫 시도에서 $s = 7$이고 출력은 $(83, 97)$입니다. $83 \cdot 97 = 8051$입니다. 두 인수가 가까워 한 번에 끝났습니다.
:::

:::example[두 인수가 먼 $n = 1649$]
$40^2 = 1600 < 1649 \le 1681 = 41^2$이므로 $t_0 = 41$입니다. $t^2 - 1649$는 $t = 41, 42, \dots$에서 $32, 115, 200, 287, \dots$이고, 처음으로 제곱이 되는 것은 $t = 57$에서 $57^2 - 1649 = 1600 = 40^2$입니다. 출력은 $(17, 97)$이고 제곱인지 본 수는 $57 - 41 + 1 = 17$개입니다. (라)의 식으로는 $2t = 17 + 97 = 114$입니다.
:::

:::counterexample[$2$로 한 번만 나누어지는 짝수에 쓴 절차]
$n = 6$에 그대로 쓰면 $t_0 = 3$이고 $t^2 - 6$은 $3, 10, 19, 30, \dots$으로 끝나지 않습니다. 실제로 $t^2 - s^2$을 $4$로 나눈 나머지는 $0, 1, 3$ 가운데 하나이므로 $4$로 나눈 나머지가 $2$인 수는 두 제곱수의 차가 아닙니다. $6 = 2 \cdot 3$처럼 홀짝이 다른 두 인수는 평균이 정수가 아니기 때문입니다. 그래서 $n$이 홀수라는 가정을 둡니다.
:::

:::counterexample[소수에서 끝까지 가는 경우]
$n = 13$이면 $t_0 = 4$이고 $t^2 - 13$은 $3, 12, 23, 36$입니다. $t = 7$에서 $36 = 6^2$이 되어 출력은 $(1, 13)$이고, $2 \cdot 7 = 14 = n + 1$입니다. (다)에 의해 이 출력은 $13$이 소수라는 것을 알려 주지만, 제곱인지 보는 수가 $4$개로 $n$이 커지면 그만큼 늘어납니다. 소수인지 알아보는 데는 이 강의의 앞 단원의 판정들이 따로 있습니다.
:::

## 확인 질문

:::check[$n = 45$에서 절차는 무엇을 출력합니까? 출력이 $45$의 소인수분해를 줍니까?]
$6^2 = 36 < 45 \le 49 = 7^2$이므로 $t_0 = 7$이고 $49 - 45 = 4 = 2^2$입니다. 출력은 $(5, 9)$입니다. (다)에 의해 $5$는 제곱이 $45$ 이하인 $45$의 약수 가운데 가장 큰 것입니다. $9 = 3^2$는 소수가 아니므로 출력은 소인수분해가 아니고, 약수 $1 < 5 < 45$ 하나를 주는 것입니다.
:::

:::check[$n = 9$이면 출력은 무엇입니까?]
$t_0 = 3$이고 $3^2 - 9 = 0 = 0^2$이므로 $s = 0$이고 출력은 $(3, 3)$입니다. (라)의 마지막 문장의 경우입니다.
:::
