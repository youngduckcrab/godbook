---
title: 치우친 동전 열의 압축
title_en: Compressing Biased Coin Sequences
aliases: [고정 길이 원천 부호화의 예, 치우친 동전, examples of source coding, biased coin]
kind: proposition
proof: full
field: information-theory
msc: ["94A29", "94A15"]
level: undergrad
summary: 앞면이 나올 확률이 t < 1/2 인 동전을 n번 던진 열에서는 앞면이 적은 열일수록 확률이 크므로, 되찾기 오류 확률이 가장 작은 고정 길이 부호화를 이항계수로 셀 수 있다. 가장 작은 오류 확률의 식을 증명하고, 길이 1000 인 열을 몇 비트로 적을 때 오류 확률이 얼마인지를 계산해 엔트로피와 비교한다. 균등 분포에서는 개수를 줄인 만큼 틀린다.
requires: [set, finite-set, number-of-elements-is-unique, subset-of-finite-set, finite-product-of-reals, power-of-a-real-number, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, binomial-coefficient, number-of-subsets-of-given-size, natural-logarithm, laws-of-logarithm, discrete-probability-space, properties-of-probability, product-probability-space, random-variable-and-its-distribution, binomial-distribution, expectation, variance, uniform-distribution, entropy-of-a-finite-distribution, binary-entropy-function, self-information-and-aep, smallest-high-probability-sets, fixed-length-source-coding-theorem, source-coding-converse]
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "4절 (4.31), (4.32)와 그 사이의 문장, Theorem 4.7 (p.40–41)"
    checked: original
    note: "출처는 허락하는 오류 δ 를 정해 놓고 그것을 이루는 가장 작은 비트 수를 묻고, 큰 N 에서의 답을 Theorem 4.7 로 적는다. 이 항목은 두 글자의 원천에서 비트 수를 정해 놓고 가장 작은 오류 확률을 식으로 적고, 길이 1000 에서 그 값을 계산해 정리와 견준다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{PM}(A)$와 엔트로피 $\operatorname{H}(p)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, $\operatorname{h}$는 [[binary-entropy-function|이진 엔트로피 함수]]이다. $A^n$, $p^n$, $P^n$과 정보량의 분산 $v = \operatorname{Var}(\iota_p)$는 [[self-information-and-aep|정보량의 평균과 점근 등분배]]의 것이고, 고정 길이 부호화와 되찾기 오류 확률 $\operatorname{Fail}_p(f, g)$는 [[fixed-length-source-coding-theorem|고정 길이 원천 부호화 정리]]의 것이다. $b_{n,t}$는 [[binomial-distribution|이항분포]]이고 $C(n, j)$는 [[binomial-coefficient|이항계수]]이며, $\{r, \dots, s\}$는 정수 구간이다. $n$은 자연수이고 $E$는 공집합이 아닌 유한집합이다.

(1)–(3)에서 $A = \{0, 1\}$, $0 < t < 1/2$, $q = 1 - t$이고 $p(1) = t$, $p(0) = q$이다. $x \in A^n$에서 $x_i = 1$인 $i$의 개수를 $w(x)$로 쓰고, $r \in \{0, \dots, n\}$에 대하여 $U_r = \{x \in A^n : w(x) \le r\}$로 쓴다.

1. (열의 확률) $x \in A^n$이면 $p^n(x) = t^{w(x)} q^{n - w(x)}$이다. $x, y \in A^n$이고 $w(x) < w(y)$이면 $p^n(x) > p^n(y)$이다. 또
   $$
   \begin{aligned}
   |U_r| &= \sum_{j \in \{0, \dots, r\}} C(n, j), \\
   P^n(U_r) &= \sum_{j \in \{0, \dots, r\}} b_{n,t}(j)
   \end{aligned}
   $$
   이다.
2. (엔트로피와 분산) $\operatorname{H}(p) = \operatorname{h}(t)$이고 $v = tq\,(\ln q - \ln t)^2$이다.
3. (가장 작은 오류 확률) $r \in \{0, \dots, n - 1\}$이고 $|U_r| \le |E| \le |U_{r+1}|$이라 하자. $A^n$의 $E$로의 고정 길이 부호화 $(f, g)$에 걸친 $\operatorname{Fail}_p(f, g)$의 값 가운데 가장 작은 것이 있고, 그것은
   $$
   \begin{aligned}
   &1 - P^n(U_r) \\
   &\quad - (|E| - |U_r|)\,t^{r+1} q^{n-r-1}
   \end{aligned}
   $$
   이다.
4. (균등 분포) $A$가 공집합이 아닌 유한집합이고 $p$가 $A$ 위의 [[uniform-distribution|균등 분포]]이면, $A^n$의 $E$로의 모든 고정 길이 부호화 $(f, g)$에서
   $$
   \operatorname{Fail}_p(f, g) \ge 1 - \frac{|E|}{|A^n|}
   $$
   이다. $|E| \le |A^n|$이면 등호가 성립하는 $(f, g)$가 있다.
:::

:::english
$\operatorname{PM}(A)$ and the entropy $\operatorname{H}(p)$ are as in the entry on the entropy of a finite distribution, and $\operatorname{h}$ is the binary entropy function. $A^n$, $p^n$, $P^n$ and the variance $v = \operatorname{Var}(\iota_p)$ of the self-information are as in the entry on the asymptotic equipartition property; fixed-length source codes and the probability of failure $\operatorname{Fail}_p(f, g)$ are as in the entry on the fixed-length source coding theorem. $b_{n,t}$ is the binomial distribution, $C(n, j)$ is the binomial coefficient, and $\{r, \dots, s\}$ is an interval of integers. $n$ is a natural number and $E$ is a nonempty finite set.

In (1)–(3) we have $A = \{0, 1\}$, $0 < t < 1/2$, $q = 1 - t$, $p(1) = t$ and $p(0) = q$. For $x \in A^n$ we write $w(x)$ for the number of $i$ with $x_i = 1$, and for $r \in \{0, \dots, n\}$ we write $U_r = \{x \in A^n : w(x) \le r\}$.

1. (Probability of a sequence) If $x \in A^n$, then $p^n(x) = t^{w(x)} q^{n - w(x)}$. If $x, y \in A^n$ and $w(x) < w(y)$, then $p^n(x) > p^n(y)$. Moreover
   $$
   \begin{aligned}
   |U_r| &= \sum_{j \in \{0, \dots, r\}} C(n, j), \\
   P^n(U_r) &= \sum_{j \in \{0, \dots, r\}} b_{n,t}(j).
   \end{aligned}
   $$
2. (Entropy and variance) $\operatorname{H}(p) = \operatorname{h}(t)$ and $v = tq\,(\ln q - \ln t)^2$.
3. (Least probability of failure) Let $r \in \{0, \dots, n - 1\}$ and $|U_r| \le |E| \le |U_{r+1}|$. Among the values of $\operatorname{Fail}_p(f, g)$ over all fixed-length source codes $(f, g)$ from $A^n$ to $E$ there is a least one, namely
   $$
   \begin{aligned}
   &1 - P^n(U_r) \\
   &\quad - (|E| - |U_r|)\,t^{r+1} q^{n-r-1}.
   \end{aligned}
   $$
4. (Uniform distribution) If $A$ is a nonempty finite set and $p$ is the uniform distribution on $A$, then for every fixed-length source code $(f, g)$ from $A^n$ to $E$,
   $$
   \operatorname{Fail}_p(f, g) \ge 1 - \frac{|E|}{|A^n|}.
   $$
   If $|E| \le |A^n|$, there is $(f, g)$ for which equality holds.
:::

## 직관

앞면이 드물게 나오는 동전을 여러 번 던진 기록을 짧게 적어 두려 합니다. 번호표가 정해진 장수만 있다면, 번호표는 가장 나올 법한 기록부터 나누어 주는 것이 좋습니다. 앞면이 $0$번인 기록, $1$번인 기록, $2$번인 기록의 차례로 주다가 번호표가 떨어지면 멈춥니다. 번호표를 받지 못한 기록이 나오면 틀리고, 그 확률이 (3)의 식입니다.

앞면이 드문 동전($t < 1/2$)이라는 가정은 확률이 큰 차례가 앞면이 적은 차례와 같다는 (1)에서 쓰입니다. $t = 1/2$이면 모든 기록의 확률이 같아서 차례를 어떻게 정해도 되고, (4)가 말하듯 번호표를 절반으로 줄이면 적어도 절반은 틀립니다. 줄일 수 있는 것은 치우침이 있을 때입니다.

## 증명

:::idea
확률이 큰 열부터 모은 집합은 원소의 개수가 같은 집합 가운데 확률이 가장 크다. 맞게 되찾는 열은 많아야 $|E|$개이므로, 확률이 큰 열 $|E|$개를 맞게 되찾는 것이 가장 좋다.
:::

:::hint
$|U_r| \le |E| \le |U_{r+1}|$이면 $U_r$에 $w(x) = r + 1$인 열을 $|E| - |U_r|$개 더한다.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (6)"처럼, [[fixed-length-source-coding-theorem|고정 길이 원천 부호화 정리]]의 번호를 "정리의 (1)"처럼, [[smallest-high-probability-sets|확률이 큰 집합의 크기]]의 번호를 "크기의 (5)"처럼 쓴다.

**(1)의 증명.** $(A^n, p^n)$은 성공 확률이 $t$인 $n$번의 [[product-probability-space|베르누이 시행]]의 확률공간이고 $w(x)$는 성공 횟수이다. 첫 식은 그 항목의 (5)의 (ii)이다. $k = w(x) < l = w(y)$이면
$$
\begin{aligned}
p^n(x) &= t^k q^{l-k} q^{n-l}, \\
p^n(y) &= t^k t^{l-k} q^{n-l}
\end{aligned}
$$
이고, $0 < t < q$이므로 [[power-of-a-real-number]]의 (6)의 (ii)에 의해 $t^{l-k} < q^{l-k}$이다. 나머지 인수는 양수이므로 $p^n(x) > p^n(y)$이다.

$j \in \{0, \dots, n\}$에 대하여 $w(x) = j$인 $x$ 전체의 집합을 $V_j$라 하면 [[binomial-distribution|이항분포]]의 (2)의 (ii)에 의해 $|V_j| = C(n, j)$이고 $P^n(V_j) = b_{n,t}(j)$이다. $U_r$는 $j \in \{0, \dots, r\}$인 $V_j$로 나뉘므로 합의 (6)을 $1$과 $p^n(x)$에 써서 나머지 두 식을 얻는다.

**(2)의 증명.** 첫 식은 [[binary-entropy-function|이진 엔트로피 함수]]의 (2)의 (i)이다. $c = \ln q - \ln t$로 두면 $\iota_p(1) = -\ln t = -\ln q + c$이고 $\iota_p(0) = -\ln q$이므로, $a \in A$에서 $\iota_p(a) = ca - \ln q$이다. $a$에서의 값이 $a$인 $(A, p)$ 위의 확률변수를 $X$라 하면 $X^2 = X$이고 $\mathbb{E}(X) = t$이므로([[expectation|기댓값]]의 (3)의 (iii)) [[variance|분산]]의 (2)에 의해 $\operatorname{Var}(X) = t - t^2 = tq$이다. 분산의 (3)에 의해 $v = \operatorname{Var}(cX - \ln q) = c^2 tq$이다.

**(3)의 증명.** $m = |E| - |U_r|$라 하면 $0 \le m \le |U_{r+1}| - |U_r| = |V_{r+1}|$이다. $s = |V_{r+1}|$이라 하고 전단사 $u : \{1, \dots, s\} \to V_{r+1}$을 잡아 $D = u(\{1, \dots, m\})$으로 두면 $D \subseteq V_{r+1}$이고 $|D| = m$이다. $U = U_r \cup D$로 두면 $|U| = |E|$이다. $x \in U$, $y \in A^n - U$라 하자. $y \notin U_r$이므로 $w(y) \ge r + 1 \ge w(x)$이고, (1)에 의해 $p^n(x) \ge p^n(y)$이다($w(x) = w(y)$이면 두 값이 같다).

$(f, g)$를 $A^n$의 $E$로의 고정 길이 부호화라 하고 $S = \operatorname{Ok}(f, g)$라 하자. 정리의 (1)의 (i)에 의해 $|S| \le |E| = |U|$이므로 크기의 (5)에 의해 $P^n(S) \le P^n(U)$이고, [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해
$$
\begin{aligned}
\operatorname{Fail}_p(f, g) &= 1 - P^n(S) \\
&\ge 1 - P^n(U)
\end{aligned}
$$
이다. 정리의 (1)의 (ii)에 의해 $\operatorname{Fail}_p(f, g) \le 1 - P^n(U)$인 $(f, g)$도 있으므로 가장 작은 값은 $1 - P^n(U)$이다. $U_r \cap D = \emptyset$이고 $D$의 $m$개의 열의 확률은 모두 $t^{r+1} q^{n-r-1}$이므로 $P^n(U) = P^n(U_r) + m\,t^{r+1} q^{n-r-1}$이다.

**(4)의 증명.** 모든 $x \in A^n$에서 $p^n(x)$는 모든 항이 $1/|A|$인 열의 곱이라서 같은 값이고 그 합이 $1$이므로 $p^n(x) = 1/|A^n|$이다. 따라서 $S \subseteq A^n$이면 $P^n(S) = |S|/|A^n|$이다. $S = \operatorname{Ok}(f, g)$로 두고 정리의 (1)의 (i)을 쓰면 부등식이다. $|E| \le |A^n|$이면 (3)의 $D$처럼 원소가 $|E|$개인 $S \subseteq A^n$을 잡아 정리의 (1)의 (ii)를 쓴다. 그러면 $\operatorname{Fail}_p(f, g) \le 1 - |E|/|A^n|$인 $(f, g)$를 얻고, 앞의 부등식에 의해 등호이다.
:::

## 예시와 반례

:::example[길이 1000인 열을 비트로 적기]
$t = 1/10$, $n = 1000$이라 합시다. $\operatorname{H}(p) = \operatorname{h}(1/10) \approx 0.3251$이고, $n\operatorname{H}(p)/\ln 2 \approx 469.0$입니다. $E = \{0, 1\}^{\{1, \dots, k\}}$로 두면 $|E| = 2^k$이고, (3)의 가장 작은 되찾기 오류 확률을 유리수로 정확히 계산해 반올림하면 다음과 같습니다.

- $k = 400$이면 약 $0.981$
- $k = 469$이면 약 $0.425$
- $k = 500$이면 약 $0.109$
- $k = 569$이면 약 $1.2 \times 10^{-4}$
- $k = 600$이면 약 $8.1 \times 10^{-7}$

글자마다 엔트로피가 말하는 $0.469$비트에 $0.1$비트를 더 쓰면 오류는 만 번에 한 번 남짓이고, $1000$비트를 다 쓰는 것에 견주어 자릿수가 $43\%$ 줄어듭니다. 조금 모자라게 쓴 $k = 400$에서는 거의 언제나 틀립니다.
:::

:::example[정리가 보장하는 값과 실제 값]
위의 예에서 $k = 569$이면 $\delta = \frac{1}{n} \ln |E| - \operatorname{H}(p) \approx 0.0693$이고 $v = \frac{9}{100}(\ln 9)^2 \approx 0.4345$입니다. [[fixed-length-source-coding-theorem|고정 길이 원천 부호화 정리]]의 (2)가 보장하는 것은 되찾기 오류 확률이 $v/(n\delta^2) \approx 0.090$ 이하인 고정 길이 부호화가 있다는 것까지입니다. 실제로 가장 작은 값은 약 $1.2 \times 10^{-4}$입니다. 정리는 분산만 써서 어림하므로 이런 차이가 납니다.
:::

:::example[가장 짧은 경우]
$n = 1$이고 $|E| = 1$이면 $r = 0$, $|U_0| = 1$이고 가장 작은 오류 확률은 $1 - q = t$입니다. 늘 $0$이라고 답하는 것입니다. $|E| = 2$이면 $|U_1| = 2$이므로 가장 작은 값은 $1 - q - t = 0$입니다.
:::

:::counterexample[앞면의 확률이 1/2보다 큰 동전]
$t = 9/10$, $n = 1$이면 $U_0 = \{(0)\}$이고 $P^1(U_0) = 1/10$입니다. $|E| = 1$일 때 (3)의 식은 $9/10$이지만, 늘 $1$이라고 답하면 오류 확률이 $1/10$입니다. $t < 1/2$이라는 가정을 빼면 (3)이 틀립니다. 이 경우에는 $0$과 $1$의 이름을 바꾸면 됩니다.
:::

## 확인 질문

:::check[공평한 동전을 $1000$번 던진 열을 $990$비트로 적으면 되찾기 오류 확률은 가장 작아도 얼마인가?]
(4)에 의해 $1 - 2^{990}/2^{1000} = 1 - 2^{-10} \approx 0.999$입니다. 열 비트를 아끼려다 거의 언제나 틀리게 됩니다.
:::

:::check[$n = 2$, $t = 1/10$, $|E| = 2$이면 가장 작은 되찾기 오류 확률은 얼마인가?]
$|U_0| = 1$, $|U_1| = 3$이므로 $r = 0$입니다. $P^2(U_0) = 0.81$이고 $w(x) = 1$인 열의 확률은 $0.09$이므로 값은 $1 - 0.81 - 0.09 = 0.1$입니다. $10$과 $01$ 가운데 어느 것을 맞게 되찾기로 하든 같습니다.
:::
