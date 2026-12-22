---
title: 폴라드의 p − 1 방법
title_en: Pollard's p − 1 Method
aliases: [폴라드 p-1 방법, 폴라드 방법, Pollard p-1 method, "Pollard's p-1 method", Pollard's (p-1)-method]
kind: method
field: number-theory
msc: ["11Y05", "11A51"]
level: undergrad
summary: 2 이상인 정수 N 의 약수를 찾으려고 정수 g 와 자연수 m 을 골라 g^m − 1 과 N 의 최대공약수를 구하는 절차이다. N 의 소인수 p 가 이 최대공약수를 나누는 것은 법 p 에서 g 의 위수가 m 을 나눌 때이고, 특히 p − 1 이 m 의 약수이면 그렇다는 것, 최대공약수가 1 이나 N 이면 약수를 얻지 못하고 멈춘다는 것을 보인다.
requires: [divisibility, prime-number, greatest-common-divisor, common-divisor-divides-gcd, gcd-subtract-multiple, euclidean-algorithm, division-theorem, well-ordering-principle, congruence-modulo-n, congruence-arithmetic, fermats-little-theorem, order-modulo-n, group-of-units-modulo-n, factorial, divisibility-is-transitive, double-and-add, laws-of-exponents-for-integers, prime-factorization-exists]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.3.1절 Pollard's (p − 1)-Method, pp.129–132; 본문의 논증, p.130; Algorithm 6.3.4 (Pollard p − 1 Method), pp.130–131; Examples 6.3.5–6.3.7, p.131, Example 6.3.8, p.132"
    checked: original
    note: "출처는 1부터 B 까지의 최소공배수를 m 으로 쓰고, p − 1 의 소인수분해에 나오는 소수의 거듭제곱이 모두 B 이하이면 p − 1 이 m 을 나눈다는 데서 p 가 gcd(a^m − 1, N) 을 나눈다는 것을 얻는다. a = 2 에서 시작해 실패하면 a 를 늘린다. 이 항목은 m 을 아무 자연수로 두고, 출처의 a 를 g 로 쓰며, g 와 N 이 서로소인지를 먼저 본다. (나)가 출처의 논증이고, 최대공약수가 N 이면 a^m 이 N 을 나누는 모든 소수의 거듭제곱을 법으로 1 과 합동이라는 말도 출처에 있다. (라)는 최소공배수 대신 계승으로 적었다. 예시 '$N = 2183$'은 Example 6.3.5, 예시 '$N = 91$, 지수를 줄여 약수를 얻기'는 Example 6.3.7, 반례 '최대공약수가 $1$인 $N = 1081$'은 Example 6.3.6 의 첫 시도와 6.3.2절(pp.132–133)의 N = 5959 와 같은 종류의 상황이고 수는 다르다. 확인 질문 '$N = 77$, $g = 2$, $m = 10$일 때 절차는 무엇을 출력합니까? $m = 30$이면 어떻게 됩니까?'의 둘째 부분도 Example 6.3.7 의 첫 시도처럼 최대공약수가 N 이 되는 경우이다."
  - ref: stein-elementary-number-theory
    loc: "6.3.5절 A Heuristic Explanation, p.135"
    checked: original
    note: "출처는 N 이 서로 다른 소수의 곱일 때 gcd(a^m − 1, N) 을 나누는 소인수 p_i 가 정확히 a^m ≡ 1 (mod p_i) 인 것들이라고 적는다. (다)는 이것을 법 p 에서의 위수로 쓰고, N 이 제곱 인수를 가질 때도 함께 다룬다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$N \ge 2$가 정수라 하자. 소수와 양의 약수는 [[prime-number|소수]]의 것이고 $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이다. **폴라드의 $p - 1$ 방법**(Pollard's $p - 1$ method)은 $N$의 약수 가운데 $1$과 $N$이 아닌 것을 찾아보는 다음 절차이다. 찾지 못하고 멈출 수도 있다.

1. (고르기) 정수 $g$와 자연수 $m$을 고른다.
2. (서로소 확인) $e = \gcd(g, N)$을 구한다. $1 < e < N$이면 $e$를 출력하고 끝낸다. $e = N$이면 출력 없이 멈춘다. $e = 1$이면 다음 단계로 간다.
3. (거듭제곱) $g^m$을 $N$으로 나눈 나머지 $x$를 구한다.
4. (최대공약수) $d = \gcd(x - 1, N)$을 구한다.
5. (끝내기) $1 < d < N$이면 $d$를 출력하고 끝낸다. $d = 1$이거나 $d = N$이면 출력 없이 멈춘다.

출력 없이 멈추면 다른 $g$나 $m$으로 다시 해 볼 수 있다. 이 절차는 다음 성질을 가진다. (나)–(라)에서는 $\gcd(g, N) = 1$이라 한다.

- (가) (출력은 약수) 출력이 있으면 그것은 $1$보다 크고 $N$보다 작은 $N$의 약수이다. 또 $\gcd(x - 1, N) = \gcd(g^m - 1, N)$이다.
- (나) ($p - 1$이 $m$의 약수일 때) 소수 $p$가 $p \mid N$이고 $p - 1 \mid m$이면 $p \mid d$이다. 따라서 이때 $d \ne 1$이고, 더해서 $g^m \not\equiv 1 \pmod N$이면 5단계에서 $d$가 출력된다.
- (다) (어떤 소인수가 $d$를 나누는가) $N$을 나누는 소수 $p$에 대하여, $p \mid d$인 것은 정확히 $\operatorname{ord}_p(g) \mid m$일 때이다. $d = 1$인 것은 정확히 $N$을 나누는 모든 소수 $p$에서 $\operatorname{ord}_p(g) \nmid m$일 때이고, $d = N$인 것은 정확히 $\operatorname{ord}_N(g) \mid m$일 때이다. 여기서 $\operatorname{ord}_p$와 $\operatorname{ord}_N$은 [[order-modulo-n|법 n에서의 위수]]의 것이다.
- (라) (계승을 $m$으로 쓰기) $L$이 자연수이고 $m = L!$이면, $p \mid N$이고 $p \le L + 1$인 모든 소수 $p$에서 $p \mid d$이다. $L!$은 [[factorial|계승]]이다.
- (마) ($N$이 소수일 때) $N$이 소수이면 어떤 정수 $g$와 자연수 $m$으로도 출력이 없다.
:::

:::english
Let $N \ge 2$ be an integer. **Pollard's $p - 1$ method** is the following procedure, which looks for a divisor of $N$ other than $1$ and $N$. It may stop without finding one.

1. (Choosing) Choose an integer $g$ and a natural number $m$.
2. (Checking coprimality) Compute $e = \gcd(g, N)$. If $1 < e < N$, output $e$ and finish. If $e = N$, stop without output. If $e = 1$, go to the next step.
3. (Power) Compute the remainder $x$ of $g^m$ on division by $N$.
4. (Greatest common divisor) Compute $d = \gcd(x - 1, N)$.
5. (Finishing) If $1 < d < N$, output $d$ and finish. If $d = 1$ or $d = N$, stop without output.

If the procedure stops without output, one may try again with another $g$ or $m$. The procedure has the following properties. In (b)–(d) assume $\gcd(g, N) = 1$.

- (a) (The output is a divisor) Any output is a divisor of $N$ greater than $1$ and less than $N$. Moreover $\gcd(x - 1, N) = \gcd(g^m - 1, N)$.
- (b) (When $p - 1$ divides $m$) If $p$ is a prime with $p \mid N$ and $p - 1 \mid m$, then $p \mid d$. Hence $d \ne 1$ in this case, and if in addition $g^m \not\equiv 1 \pmod N$, then $d$ is output in step 5.
- (c) (Which prime factors divide $d$) For a prime $p$ dividing $N$, we have $p \mid d$ exactly when $\operatorname{ord}_p(g) \mid m$. We have $d = 1$ exactly when $\operatorname{ord}_p(g) \nmid m$ for every prime $p$ dividing $N$, and $d = N$ exactly when $\operatorname{ord}_N(g) \mid m$. Here $\operatorname{ord}_p$ and $\operatorname{ord}_N$ are orders modulo $p$ and $N$.
- (d) (Using a factorial for $m$) If $L$ is a natural number and $m = L!$, then $p \mid d$ for every prime $p$ with $p \mid N$ and $p \le L + 1$.
- (e) (When $N$ is prime) If $N$ is prime, there is no output for any integer $g$ and natural number $m$.
:::

## 직관

$N$의 소인수 $p$를 아직 모르지만, $p$로 나누어떨어지고 $N$으로는 나누어떨어지지 않는 정수를 하나 만들 수 있다면 $N$과의 최대공약수가 약수를 드러냅니다. 페르마의 소정리는 그런 정수를 만드는 길을 줍니다. $p - 1$의 배수 $m$에 대하여 $g^m - 1$은 $p$로 나누어떨어집니다. $p$를 모르니 $p - 1$도 모르지만, 약수가 많은 $m$을 골라 두면 $p - 1$이 그 약수 가운데 하나이기를 기대해 볼 수 있습니다. 방법의 이름은 여기에서 왔습니다.

$g^m$은 매우 큰 수이지만 그대로 구할 필요가 없습니다. (가)에 의해 $N$으로 나눈 나머지만 알면 되고, 그 나머지는 [[group-of-units-modulo-n|법 n의 단원군]] $U(N)$의 원소 $[g]$에 [[double-and-add|두 배와 더하기]]의 (마)를 써서 구합니다. 최대공약수는 [[euclidean-algorithm|유클리드 호제법]]으로 구합니다. 어느 단계에서도 $N$을 소인수분해하지 않습니다.

$g$가 $N$과 서로소일 때 출력 없이 멈추는 길은 둘입니다. $m$이 너무 "적게" 담고 있어 어떤 소인수도 걸리지 않으면 $d = 1$이고, 너무 "많이" 담고 있어 $N$ 전체가 걸리면 $d = N$입니다. (다)는 그 경계를 위수로 정확히 적은 것입니다.

## 왜 올바른가

**(가)** 최대공약수는 $N$의 양의 약수이고, 출력은 $1$보다 크고 $N$보다 작을 때만 합니다. $x$는 $g^m$을 $N$으로 나눈 나머지이므로 $g^m = qN + x$인 정수 $q$가 있고, $x - 1 = (g^m - 1) - Nq$입니다. $N \ne 0$이므로 [[gcd-subtract-multiple|한 수에서 다른 수의 배수를 빼도 최대공약수는 같으므로]] $\gcd(N, g^m - 1) = \gcd(N, x - 1)$이고, 최대공약수의 (ii)로 순서를 바꾸면 됩니다.

아래에서는 $\gcd(g, N) = 1$이라 합시다. (가)에 의해 $d = \gcd(g^m - 1, N)$입니다. $p$가 $N$을 나누는 소수이면, $p \mid g$일 때 $p$가 $g$와 $N$의 공약수가 되어 $\gcd(g, N) = 1$과 어긋나므로 $p \nmid g$이고 $\gcd(g, p) = 1$입니다. 그러므로 $\operatorname{ord}_p(g)$가 정해집니다. 또 [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]에 의해, $N$을 나누는 정수 $c$에 대하여 $c \mid d$인 것은 정확히 $c \mid g^m - 1$일 때, 곧 $g^m \equiv 1 \pmod c$일 때입니다. 이것을 아래에서 **나눔 조건**이라 부르겠습니다.

**(나)** $m = (p - 1)s$인 정수 $s$가 있고 $m$과 $p - 1$이 양수이므로 $s$는 자연수입니다. [[fermats-little-theorem|페르마의 소정리]]의 (1)에 의해 $g^{p-1} \equiv 1 \pmod p$이므로 [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (6)에 의해 $g^m \equiv 1 \pmod p$이고, 나눔 조건에 의해 $p \mid d$입니다. $p > 1$이므로 $d \ne 1$입니다. $g^m \not\equiv 1 \pmod N$이면 나눔 조건을 $c = N$에 써서 $N \nmid d$이므로 $d \ne N$이고, $d$는 $N$의 양의 약수이므로 $1 < d < N$입니다.

**(다)** 첫 진술은 나눔 조건과 법 n에서의 위수의 (2)입니다. $g^m \equiv 1 \pmod p$인 것은 정확히 $\operatorname{ord}_p(g) \mid m$일 때이기 때문입니다. $d \ge 2$이면 [[prime-factorization-exists|소인수분해가 존재하므로]] $d$를 나누는 소수 $p$가 있고, [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $p \mid N$입니다. 거꾸로 $N$을 나누는 소수 $p$가 $d$를 나누면 $d \ne 1$입니다. 그러므로 $d = 1$인 것은 정확히 $N$을 나누는 어떤 소수도 $d$를 나누지 않을 때이고, 첫 진술로 바꾸면 둘째 진술입니다. $d$는 $N$의 양의 약수이므로 $d = N$인 것은 정확히 $N \mid d$일 때이고, 나눔 조건을 $c = N$에 쓰면 이것은 $g^m \equiv 1 \pmod N$, 곧 $\operatorname{ord}_N(g) \mid m$입니다.

**(라)** $p \le L + 1$이면 $1 \le p - 1 \le L$이므로 계승의 (2)에 의해 $p - 1 \mid L!$이고, (나)에 의해 $p \mid d$입니다.

**(마)** (가)에 의해 출력은 $1$보다 크고 $N$보다 작은 $N$의 약수인데, 소수 $N$에는 그런 약수가 없습니다.

## 예시와 반례

:::example[$N = 2183$]
$g = 2$, $m = 36$으로 해 봅니다. $2183$은 홀수이므로 $\gcd(2, 2183) = 1$입니다. $36$의 이진 자리는 $1, 0, 0, 1, 0, 0$이므로 지수는 $1, 2, 4, 8, 9, 18, 36$으로 늘어납니다. 법 $2183$으로 $2^9 = 512$, $2^{18} \equiv 512^2 = 262144 \equiv 184$, $2^{36} \equiv 184^2 = 33856 \equiv 1111$이므로 $x = 1111$입니다. $\gcd(1110, 2183)$을 유클리드 호제법으로 구하면
$$
\begin{aligned}
2183 &= 1 \cdot 1110 + 1073, \\
1110 &= 1 \cdot 1073 + 37, \\
1073 &= 29 \cdot 37
\end{aligned}
$$
이므로 $d = 37$이고, $2183 = 37 \cdot 59$입니다. $37 - 1 = 36$은 $m$의 약수이므로 (나)에 의해 $37$이 걸렸습니다. $59$는 걸리지 않았습니다. $59 - 1 = 58 = 2 \cdot 29$이므로 $\operatorname{ord}_{59}(2)$는 $1, 2, 29, 58$ 가운데 하나이고, 그 가운데 $36$의 약수는 $1$과 $2$뿐인데 $2^1$도 $2^2$도 법 $59$로 $1$이 아닙니다.
:::

:::example[$N = 91$, 지수를 줄여 약수를 얻기]
$91 = 7 \cdot 13$이고 $g = 2$라 합시다. $m = 12$이면 $2^{12} = 4096 = 91 \cdot 45 + 1$이므로 $x = 1$이고 $d = \gcd(0, 91) = 91$이어서 출력 없이 멈춥니다. $7 - 1 = 6$과 $13 - 1 = 12$가 모두 $12$의 약수여서 두 소인수가 함께 걸린 것입니다. $m = 6$으로 줄이면 $2^6 = 64$이고 $d = \gcd(63, 91) = 7$이 출력됩니다. 이번에는 $\operatorname{ord}_7(2) = 3$은 $6$의 약수이고 $\operatorname{ord}_{13}(2) = 12$는 $6$의 약수가 아닙니다.
:::

:::example[제곱 인수가 있는 $N = 25$]
$g = 2$, $m = 4$이면 $2^4 = 16$이고 $d = \gcd(15, 25) = 5$입니다. $N$이 서로 다른 소수의 곱이 아니어도 절차는 그대로 쓸 수 있습니다. 소인수가 $5$ 하나뿐이어도 $5 \mid 15$이고 $25 \nmid 15$이므로 약수를 얻습니다.
:::

:::counterexample[최대공약수가 $1$인 $N = 1081$]
$N = 1081 = 23 \cdot 47$에서 $g = 2$, $m = 60$이면 $x = 216$이고 $d = \gcd(215, 1081) = 1$입니다($215 = 5 \cdot 43$). $m = 60$은 약수가 많지만 $23 - 1 = 22 = 2 \cdot 11$과 $47 - 1 = 46 = 2 \cdot 23$은 $60$의 약수가 아닙니다. 이 멈춤은 $1081$이 소수라는 뜻이 아닙니다. (마)는 "소수이면 출력이 없다"이고 그 역은 이 예에서 보듯이 거짓입니다.
:::

:::counterexample[$p - 1$이 $m$의 약수가 아닌데도 $p$가 걸리는 경우]
위의 $N = 91$에서 $g = 2$, $m = 3$이면 $2^3 - 1 = 7$이므로 $d = \gcd(7, 91) = 7$입니다. $7 - 1 = 6$은 $3$의 약수가 아니지만 $\operatorname{ord}_7(2) = 3$이 $3$의 약수입니다. (나)의 조건은 $p \mid d$이기에 충분할 뿐이고, 정확한 조건은 (다)입니다.
:::

## 확인 질문

:::check[$N = 77$, $g = 2$, $m = 10$일 때 절차는 무엇을 출력합니까? $m = 30$이면 어떻게 됩니까?]
$2^{10} = 1024 = 77 \cdot 13 + 23$이므로 $x = 23$이고 $d = \gcd(22, 77) = 11$을 출력합니다. $11 - 1 = 10$이 $m$의 약수입니다. $m = 30$이면 $11 - 1 = 10$과 $7 - 1 = 6$이 모두 $30$의 약수이므로 (나)에 의해 $7$과 $11$이 모두 $d$를 나누고, $d = 77$이어서 출력 없이 멈춥니다. $m$을 배수로 키우는 것이 늘 도움이 되지는 않습니다.
:::

:::check[$N$이 짝수이고 $g$가 $N$과 서로소이면 $d$에 관하여 무엇을 알 수 있습니까?]
$2 \mid N$이고 $2 - 1 = 1$은 모든 자연수 $m$의 약수이므로 (나)에 의해 언제나 $2 \mid d$입니다. 직접 보아도 $g$가 홀수이므로 $g^m - 1$은 짝수입니다. 다만 $N = 2$이면 $d = 2 = N$이어서 출력은 없습니다.
:::
