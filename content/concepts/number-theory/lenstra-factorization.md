---
title: 렌스트라의 타원곡선 소인수분해
title_en: Lenstra's Elliptic Curve Factorization
aliases: [렌스트라 방법, 타원곡선 소인수분해, 타원곡선 방법, ECM, elliptic curve method, "Lenstra's elliptic curve factorization method", Lenstra's ECM]
kind: method
field: number-theory
msc: ["11Y05", "11G20", "14H52"]
level: undergrad
summary: 6 과 서로소인 정수 N 의 약수를 찾으려고, 정수 a 와 자연수 m 을 골라 곡선 y² = x³ + ax + 1 의 점 (0, 1) 의 m 배를 법 N 의 덧셈 공식과 두 배와 더하기로 계산해 보는 절차이다. 계산이 끝까지 되면 N 의 모든 소인수 p 에서 법 p 로 옮긴 m 배가 무한원점이 아니라는 것, 그래서 어떤 소인수 p 에서 그 m 배가 무한원점이면 계산이 멈추고 멈춤 값이 N 보다 작을 때 약수를 얻는다는 것을 보인다.
requires: [prime-number, divisibility, divisibility-is-transitive, greatest-common-divisor, common-divisor-divides-gcd, factorial, congruence-modulo-n, integers-modulo-n, number-groups, power-in-a-group, laws-of-exponents, order-of-an-element, order-divides-group-order, elliptic-curve, points-of-an-elliptic-curve, addition-on-elliptic-curve, group-law-on-elliptic-curve, double-and-add, pollard-p-minus-one-method, elliptic-curve-arithmetic-modulo-n]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.3.2 소절 Motivation for the Elliptic Curve Method (pp.132–133); 6.3.3 소절 Lenstra's Elliptic Curve Factorization Method, Algorithm 6.3.10 과 그 뒤의 문단 (pp.133–134); 6.3.4 소절 Examples (p.134); 6.3.5 소절 A Heuristic Explanation (p.135)"
    checked: original
    note: "Algorithm 6.3.10 은 m = lcm(1, 2, …, B) 를 구하고, 4a³ + 27 이 법 N 의 가역원인 a 를 골라 P = (0, 1) 의 m 배를 'an elliptic curve analog of Algorithm 2.3.13' 으로 계산해 보며, 분모가 N 과 서로소가 아닌 단계에서 그 분모와 N 의 최대공약수 g 를 구해 'If g is a nontrivial divisor, output it' 하고, 모든 분모가 서로소이면 'Fail' 을 출력한다. 이 항목은 m 을 아무 자연수로 두고, 4a³ + 27 과 N 의 최대공약수를 2단계에서 보며, 배수는 두 배와 더하기로 계산한다. 출처의 Algorithm 2.3.13 (p.35)은 2^i 제곱을 차례로 구해 곱하는 절차여서 거치는 배수가 이 항목과 다르다. 6.3.5 소절은 소인수마다 법 p 로 옮긴 점이 O 가 되는 소수와 그렇지 않은 소수가 함께 있을 때 약수를 얻는다고 발견적으로 설명하고, 6.3.2 소절은 이 방법을 폴라드의 p − 1 방법과 견준다. (나)–(라)는 그 설명을 소인수마다 진술해 증명한 것이다. 한 곡선으로 실패하면 다른 곡선으로 다시 해 볼 수 있다는 직관의 말은 출처 p.133 에도 있다. 출처는 N 이 6 과 서로소라고 가정하지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$N \ge 2$가 정수이고 $\gcd(N, 6) = 1$이라 하자. $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이다. 법 $N$ 점, 접선 계산 $\operatorname{Tan}_N$, 현 계산 $\operatorname{Ch}_N$, 계산이 멈춘다, 멈춤 값, $[k]_p$와 $\rho_p$는 [[elliptic-curve-arithmetic-modulo-n|법 N 에서의 덧셈 공식]]의 것이고, $m$의 이진 자리 $\varepsilon_r, \dots, \varepsilon_0$과 $k_0, \dots, k_r$은 [[double-and-add|두 배와 더하기]]의 2단계의 것이다. **렌스트라의 타원곡선 소인수분해**(Lenstra's elliptic curve factorization)는 $N$의 약수 가운데 $1$과 $N$이 아닌 것을 찾아보는 다음 절차이다. 찾지 못하고 멈출 수도 있다.

1. (고르기) 정수 $a$와 자연수 $m$을 고른다.
2. (곡선 확인) $e = \gcd(4a^3 + 27, N)$을 구한다. $1 < e < N$이면 $e$를 출력하고 끝낸다. $e = N$이면 출력 없이 멈춘다. $e = 1$이면 다음 단계로 간다. 이때 $(a, 1)$에 대하여 [[elliptic-curve-arithmetic-modulo-n|법 N 에서의 덧셈 공식]]의 가정이 성립하고, $P = (0, 1)$은 $(a, 1)$의 법 $N$ 점이다.
3. (시작) $Q = P$로 둔다.
4. (되풀이) $i = r - 1, r - 2, \dots, 0$에서 차례로 다음 두 단계를 한다. $r = 0$이면 아무것도 하지 않는다.
   - **두 배 단계**: 접선 계산 $\operatorname{Tan}_N(Q)$를 한다. 멈추면 그 멈춤 값 $g$를 가지고 6단계로 간다. 멈추지 않으면 $Q$를 $\operatorname{Tan}_N(Q)$로 바꾼다.
   - **더하기 단계**: $\varepsilon_i = 1$이면 현 계산 $\operatorname{Ch}_N(Q, P)$를 한다. 멈추면 그 멈춤 값 $g$를 가지고 6단계로 간다. 멈추지 않으면 $Q$를 $\operatorname{Ch}_N(Q, P)$로 바꾼다. $\varepsilon_i = 0$이면 그대로 둔다.
5. (끝까지 계산됨) 4단계가 6단계로 가지 않고 끝나면 출력 없이 멈춘다.
6. (멈춤) $g < N$이면 $g$를 출력하고 끝낸다. $g = N$이면 출력 없이 멈춘다.

출력 없이 멈추면 다른 $a$나 $m$으로 다시 해 볼 수 있다. 아래에서 $p$가 $N$의 소인수이면 $E_p = E_{[a]_p, [1]_p}(\mathbb{Z}_p)$로 쓰고, $P_p = \rho_p(P) = ([0]_p, [1]_p)$로 쓴다. 정수배 $j \cdot P_p$는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것이다. 이 절차는 다음 성질을 가진다.

- (가) (출력은 약수) 출력이 있으면 그것은 $1$보다 크고 $N$보다 작은 $N$의 약수이다.
- (나) (중간값) 2단계에서 $e = 1$이라 하고, $0 \le i < r$이라 하자. 번호 $i$의 두 배 단계가 멈추지 않으면 그 뒤의 $Q$는 $N$의 모든 소인수 $p$에서 $\rho_p(Q) = (2k_{i+1}) \cdot P_p$를 만족하고, 이어서 더하기 단계가 멈추지 않으면 그 뒤의 $Q$는 $\rho_p(Q) = k_i \cdot P_p$를 만족한다. 이 점들은 모두 $\mathbf{o}$가 아니다. 따라서 5단계에 이르면 $N$의 모든 소인수 $p$에서 $m \cdot P_p \ne \mathbf{o}$이다.
- (다) (멈춤이 일어날 조건) 2단계에서 $e = 1$이고 $N$의 어떤 소인수 $p$에서 $m \cdot P_p = \mathbf{o}$이면, 절차는 5단계에 이르지 않고 6단계로 간다. 특히 $|E_p|$가 $m$을 나누는 소인수 $p$가 있으면 그렇다.
- (라) (어느 소인수가 멈춤 값을 나누는가) 번호 $i$의 단계에서 멈췄다고 하고 $j = k_{i+1}$이라 하자. $N$의 소인수 $p$가 멈춤 값 $g$를 나누는 것은, 두 배 단계에서 멈췄으면 정확히 $(2j) \cdot P_p = \mathbf{o}$일 때이고, 더하기 단계에서 멈췄으면 정확히 $(2j - 1) \cdot P_p = \mathbf{o}$이거나 $(2j + 1) \cdot P_p = \mathbf{o}$일 때이다. 따라서 멈춘 단계에서 이 조건이 성립하지 않는 소인수가 하나라도 있으면 $g < N$이고 $g$가 출력된다.
- (마) (계승을 $m$으로 쓰기) $L$이 자연수이고 $m = L!$이며 2단계에서 $e = 1$이라 하자. $|E_p| \le L$인 소인수 $p$가 있으면 절차는 6단계로 간다. $L!$은 [[factorial|계승]]이다.
- (바) ($N$이 소수일 때) $N$이 소수이면 어떤 $a$와 $m$으로도 출력이 없다.
:::

:::english
Let $N \ge 2$ be an integer with $\gcd(N, 6) = 1$. Points modulo $N$, the tangent computation $\operatorname{Tan}_N$, the chord computation $\operatorname{Ch}_N$, stopping, stopping values, $[k]_p$ and $\rho_p$ are those of the entry on the addition formulas modulo $N$, and the binary digits $\varepsilon_r, \dots, \varepsilon_0$ and $k_0, \dots, k_r$ of $m$ are those of step 2 of double-and-add. **Lenstra's elliptic curve factorization** is the following procedure, which looks for a divisor of $N$ other than $1$ and $N$; it may stop without finding one.

1. (Choosing) Choose an integer $a$ and a natural number $m$.
2. (Checking the curve) Compute $e = \gcd(4a^3 + 27, N)$. If $1 < e < N$, output $e$ and finish; if $e = N$, stop without output; if $e = 1$, go on. Then the hypotheses of the entry on the addition formulas modulo $N$ hold for $(a, 1)$, and $P = (0, 1)$ is a point modulo $N$ of $(a, 1)$.
3. (Start) Put $Q = P$.
4. (Loop) For $i = r - 1, r - 2, \dots, 0$ in turn: **doubling step**: perform $\operatorname{Tan}_N(Q)$; if it stops, go to step 6 with its stopping value $g$; otherwise replace $Q$ by $\operatorname{Tan}_N(Q)$. **Adding step**: if $\varepsilon_i = 1$, perform $\operatorname{Ch}_N(Q, P)$; if it stops, go to step 6 with its stopping value $g$; otherwise replace $Q$ by $\operatorname{Ch}_N(Q, P)$. If $\varepsilon_i = 0$, do nothing. If $r = 0$, nothing is done.
5. (Computed to the end) If step 4 ends without going to step 6, stop without output.
6. (Stopping) If $g < N$, output $g$ and finish; if $g = N$, stop without output.

For a prime factor $p$ of $N$ write $E_p = E_{[a]_p, [1]_p}(\mathbb{Z}_p)$ and $P_p = \rho_p(P) = ([0]_p, [1]_p)$. The procedure has the following properties.

- (a) (The output is a divisor) Any output is a divisor of $N$ greater than $1$ and less than $N$.
- (b) (Intermediate values) Suppose $e = 1$ in step 2 and $0 \le i < r$. If the doubling step with index $i$ does not stop, the new $Q$ satisfies $\rho_p(Q) = (2k_{i+1}) \cdot P_p$ for every prime factor $p$ of $N$; if the following adding step does not stop, the new $Q$ satisfies $\rho_p(Q) = k_i \cdot P_p$. None of these points is $\mathbf{o}$. Hence if step 5 is reached, $m \cdot P_p \ne \mathbf{o}$ for every prime factor $p$ of $N$.
- (c) (When stopping happens) If $e = 1$ in step 2 and $m \cdot P_p = \mathbf{o}$ for some prime factor $p$ of $N$, the procedure does not reach step 5 but goes to step 6. In particular this happens if $|E_p|$ divides $m$ for some prime factor $p$.
- (d) (Which prime factors divide the stopping value) Suppose the procedure stops at the step with index $i$, and let $j = k_{i+1}$. A prime factor $p$ of $N$ divides the stopping value $g$ exactly when $(2j) \cdot P_p = \mathbf{o}$, if it stopped at the doubling step, and exactly when $(2j - 1) \cdot P_p = \mathbf{o}$ or $(2j + 1) \cdot P_p = \mathbf{o}$, if it stopped at the adding step. Hence if some prime factor fails this condition at the step where it stopped, then $g < N$ and $g$ is output.
- (e) (Using a factorial for $m$) If $L$ is a natural number, $m = L!$, $e = 1$ in step 2, and some prime factor $p$ has $|E_p| \le L$, the procedure goes to step 6.
- (f) (When $N$ is prime) If $N$ is prime, there is no output for any $a$ and $m$.
:::

## 직관

[[pollard-p-minus-one-method|폴라드의 p − 1 방법]]은 법 $N$으로 $g^m$을 계산해, $N$의 소인수 $p$ 가운데 법 $p$에서 $g$의 위수가 $m$을 나누는 것이 있으면 그것을 드러냅니다. 렌스트라의 방법은 단원군 대신 타원곡선의 점의 군을 씁니다. 법 $N$으로 점의 $m$배를 계산해 가다가, 어떤 소인수 $p$에서 법 $p$로 본 점이 무한원점에 닿으면 그 순간 분모가 $p$로 나누어떨어져 계산이 멈추고, 분모와 $N$의 최대공약수가 $p$를 품습니다.

폴라드의 방법에서는 단원군의 크기 $p - 1$이 $m$의 약수이면 $p$가 드러납니다. 렌스트라의 방법에서는 그 자리에 점의 개수 $|E_p|$가 옵니다. $p - 1$은 $p$가 정해지면 하나뿐이지만, $|E_p|$는 $a$를 바꾸면 달라질 수 있습니다. 그래서 한 $a$로 실패하면 다른 $a$로 다시 해 볼 수 있습니다.

멈춤이 늘 약수를 주는 것은 아닙니다. 분모가 $N$의 배수가 되면 멈춤 값은 $N$ 자신입니다. (라)는 어느 소인수가 멈춤 값을 나누는지를 배수의 말로 적은 것이고, 소인수마다 사정이 다르기만 하면 약수가 나옵니다. 또 멈춤이 꼭 무한원점에서만 일어나지는 않습니다. 더하기 단계에서는 법 $p$로 본 $Q$가 $P_p$와 같아도 현 계산을 할 수 없어 멈춥니다.

## 왜 올바른가

[[elliptic-curve-arithmetic-modulo-n|법 N 에서의 덧셈 공식]]을 "공식 항목"이라 부른다.

**2단계.** $4a^3 + 27 \cdot 1^2 = 4a^3 + 27$이므로 $e = 1$이면 공식 항목의 가정이 $(a, 1)$에 대하여 성립하고, $1^2 = 0^3 + a \cdot 0 + 1$이므로 $P = (0, 1)$은 법 $N$ 점이다. 공식 항목의 (2)에 의해 4단계에서 $Q$는 늘 법 $N$ 점이므로 다음 계산을 할 수 있다.

**(가)** 2단계의 $e$와 6단계의 $g$는 최대공약수이므로 $N$의 양의 약수이고, 출력은 $1 < e < N$이거나 $1 < g < N$일 때만 한다. 6단계의 $g$는 멈춤 값이므로 공식 항목의 (5)에 의해 $g > 1$이다.

**(나)** $p$를 $N$의 소인수라 하자. 공식 항목의 (3)에 의해 $([a]_p, [1]_p)$는 $\mathbb{Z}_p$ 위의 타원곡선이고 $P_p$는 그 점이다. 같은 $m$과 점 $P_p$로 군 $E_p$에서 [[double-and-add|두 배와 더하기]]를 한다고 하자. 4단계의 각 단계가 멈추지 않으면, 공식 항목의 (3)에 의해 그 단계 뒤의 $\rho_p(Q)$는 그 단계 앞의 $\rho_p(Q)$에 $E_p$의 덧셈을 한 것, 곧 두 배 단계이면 $\rho_p(Q) + \rho_p(Q)$, 더하기 단계이면 $\rho_p(Q) + P_p$이고, $\mathbf{o}$가 아니다. 3단계에서 $\rho_p(Q) = P_p$이므로 단계의 수에 대한 귀납으로, 멈추지 않은 단계까지는 $\rho_p(Q)$가 $E_p$에서 한 두 배와 더하기의 $Q$와 같다. 두 배와 더하기의 (나)에 의해 그 값은 번호 $i$의 두 배 단계 뒤 $(2k_{i+1}) \cdot P_p$, 더하기 단계 뒤 $k_i \cdot P_p$이고, 출력은 $m \cdot P_p$이다. 5단계에 이르면 모든 단계가 멈추지 않았으므로 $m \cdot P_p = \rho_p(Q) \ne \mathbf{o}$이다($r = 0$이면 $m = 1$이고 $m \cdot P_p = P_p \ne \mathbf{o}$이다).

**(다)** 앞 문장은 (나)의 마지막 문장의 대우이다. $|E_p|$가 $m$을 나누어 $m = |E_p| \cdot t$이면, [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 (5)에 의해 $|E_p| \cdot P_p = \mathbf{o}$이고, 그 (3)에 의해 $m \cdot P_p = t \cdot (|E_p| \cdot P_p) = t \cdot \mathbf{o} = \mathbf{o}$이다.

**(라)** 멈춘 단계의 앞까지는 (나)에 의해 $\rho_p(Q) = j \cdot P_p$(두 배 단계) 또는 $\rho_p(Q) = (2j) \cdot P_p$(더하기 단계)이다. 공식 항목의 (5)에 의해 $p \mid g$인 것은 정확히 $p$가 그 계산의 분모를 나눌 때이다. 두 배 단계이면 공식 항목의 (4)의 (i)에 의해 이것은 $\rho_p(Q) + \rho_p(Q) = (2j) \cdot P_p = \mathbf{o}$와 같다. 더하기 단계이면 그 (4)의 (ii)에 의해 이것은 $P_p = \rho_p(Q)$이거나 $P_p = -\rho_p(Q)$인 것과 같고, 타원곡선의 점은 아벨군을 이룬다의 (3)에 의해 각각 $(2j - 1) \cdot P_p = \mathbf{o}$, $(2j + 1) \cdot P_p = \mathbf{o}$와 같다. 조건이 성립하지 않는 소인수 $p$가 있으면 $p \nmid g$이므로 $g \ne N$이고, 공식 항목의 (5)에 의해 $1 < g < N$이다.

**(마)** $|E_p|$는 $\mathbf{o}$를 원소로 가지므로 $1 \le |E_p| \le L$이고, 계승의 (2)에 의해 $|E_p| \mid L!$이다. (다)를 쓴다.

**(바)** 출력은 $1$보다 크고 $N$보다 작은 $N$의 약수인데, 소수 $N$에는 그런 약수가 없다.

## 예시와 반례

:::example[법 35 에서 두 배 단계가 7 을 주는 경우]
$N = 35$, $a = 6$, $m = 12$로 해 봅니다. $4 \cdot 216 + 27 = 891 = 3^4 \cdot 11$이므로 2단계의 $e$는 $1$입니다. $12$의 이진 자리는 $1, 1, 0, 0$이므로 $Q$는 $P = (0, 1)$에서 $(9, 7)$, $(7, 6)$, $(2, 14)$로 바뀌고, 그다음 두 배 단계의 분모 $2 \cdot 14 = 28$에서 멈춰 $\gcd(28, 35) = 7$을 출력합니다. (나)에 의해 $(9, 7)$을 법 $7$로 옮긴 $(2, 0)$이 $2 \cdot P_7$이고, $y$좌표가 $0$이므로 $4 \cdot P_7 = \mathbf{o}$입니다. 그래서 $12 \cdot P_7 = \mathbf{o}$이고, $5 \nmid 28$이므로 (라)에 의해 $12 \cdot P_5 \ne \mathbf{o}$입니다. $7$은 멈춤 값을 나누고 $5$는 나누지 않습니다.
:::

:::counterexample[모든 소인수에서 위수가 같은 점]
$a = 0$이면 곡선은 $y^2 = x^3 + 1$이고, 어느 소인수 $p$에서나 $2 \cdot P_p = ([0]_p, [-1]_p) = -P_p$이어서 $3 \cdot P_p = \mathbf{o}$입니다. $\gcd(N, 6) = 1$이므로 2단계의 $e = \gcd(27, N)$은 $1$입니다. $m = 3$이면 두 배 단계에서 $Q$가 $(0, N - 1)$이 되고, 이어지는 더하기 단계의 분모가 $0 - 0 = 0$이어서 멈춤 값은 $\gcd(0, N) = N$입니다. 모든 소인수가 (라)의 조건 $(2 \cdot 1 + 1) \cdot P_p = \mathbf{o}$를 만족하는 경우입니다. (다)에 의해 멈추기는 하지만 약수는 나오지 않습니다.
:::

## 확인 질문

:::check[2단계를 지나 6단계로 간 뒤 출력이 없다면, $N$의 소인수들에 대하여 무엇을 알 수 있습니까?]
$g = N$이므로 (라)에 의해 멈춘 단계에서 $N$의 모든 소인수 $p$가 그 단계의 조건을 만족합니다. 예를 들어 두 배 단계에서 멈췄으면 모든 소인수에서 $(2j) \cdot P_p = \mathbf{o}$입니다. 다만 그것만으로 $g = N$이 따라 나오지는 않습니다. $N$이 $25$처럼 제곱 인수를 가지면 소인수가 모두 분모를 나누어도 $N$은 분모를 나누지 않을 수 있습니다.
:::

:::check[$m = 1$이면 절차는 무엇을 합니까?]
$m = 1$이면 $r = 0$이어서 4단계에서 아무것도 하지 않고, 2단계에서 $e = 1$이면 5단계에서 출력 없이 멈춥니다. (나)의 결론 $1 \cdot P_p = P_p \ne \mathbf{o}$와 맞습니다.
:::
