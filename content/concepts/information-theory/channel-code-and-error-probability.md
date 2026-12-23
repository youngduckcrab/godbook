---
title: 채널 부호와 오류 확률
title_en: Channel Codes and Error Probability
aliases: [채널 부호, 메시지, 복호, 평균 오류 확률, 최대 오류 확률, 전송률, channel code, encoder, decoder, average error probability, maximal error probability, rate]
kind: definition
field: information-theory
msc: ["94A24", "94A40"]
level: undergrad
summary: M개의 메시지를 채널의 입력으로 옮기는 함수와 받은 것에서 메시지를 되찾는 함수의 쌍을 채널 부호라 정의하고, 메시지마다의 오류 확률과 그 평균과 최댓값, 전송률을 정한다. 평균 오류 확률을 보낸 메시지와 되찾은 메시지가 다를 확률로 읽고, 두 메시지에 같은 부호어를 주면 오류가 반드시 생긴다는 것과 부호 이론의 블록 부호와의 관계를 보인다.
requires: [set, function, cartesian-product, finite-set, number-of-elements-is-unique, number-of-functions, image-and-preimage, image-of-finite-set, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, maximum-of-finite-set, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, discrete-probability-space, random-variable-and-its-distribution, order-of-a-finite-field, block-code-and-minimum-distance, discrete-memoryless-channel]
sources:
  - ref: infotheo-rocq-formalization
    loc: "information_theory/channel_code.v:48–109"
    checked: original
    note: "출처는 메시지의 집합을 아무 유한집합으로 두고, 부호화 함수(53줄)와 복호 함수(54줄)의 쌍을 부호라 한다. 출처의 복호 함수는 값이 없음(None)을 낼 수 있고 그때는 오류로 센다. 이 항목의 복호는 늘 메시지 하나를 낸다. 값이 없음을 내는 자리에서 아무 메시지나 내게 고치면 오류 확률은 커지지 않으므로, 오류 확률의 위쪽 어림에는 차이가 없다. 메시지마다의 오류 확률은 62줄, 평균은 67줄이고, 0 이상 1 이하라는 것은 72–84줄로 (1)의 일부이다. 전송률(58줄)은 밑이 2 인 로그로 적혀 있어 이 항목의 값을 ln 2 로 나눈 것이다. 맞게 되찾을 확률을 1 에서 평균 오류 확률을 뺀 것으로 정하고(86줄), 그것이 메시지마다 바르게 되찾는 출력에 걸친 채널의 값의 합을 평균한 것임을 보이는 부분(95–109줄)은 (1)의 (i)의 둘째 식을 메시지에 걸쳐 평균한 것이다. 출처도 부호화 함수가 단사라고 가정하지 않는다."
  - ref: judson-abstract-algebra
    loc: "8.1절, Example 8.4, p.94; Block Codes 소절 첫 문단, p.96"
    checked: original
    note: "출처의 (n, m)-블록 부호는 이진 m-튜플을 n-튜플로 옮기는 단사인 부호화 함수와 복호 함수로 이루어지고, 부호어는 부호화 함수의 상의 원소이다. 이 항목의 (5)가 이 말과 이 항목의 말을 잇는다. 예시 '세 번 되풀이하는 채널 부호' 는 8.1절의 세 번 되풀이하기(Example 8.4)와 같은 부호화이고, 이 항목은 오류 확률을 계산한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
채널, $n$번 쓰는 채널 $W^n$, $A^n$은 [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set]]의 것이다. 자연로그 $\ln$은 [[natural-logarithm]]의 것이고, 실수의 공집합이 아닌 유한 부분집합의 최댓값은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다. 아래에서 $A$, $B$는 공집합이 아닌 유한집합이고 $W$는 $A$에서 $B$로의 채널이며 $M$은 자연수이다.

**채널 부호.** $\{1, \dots, M\}$의 원소를 **메시지**(message)라 부른다. 함수
$$
\begin{aligned}
f &: \{1, \dots, M\} \to A, \\
g &: B \to \{1, \dots, M\}
\end{aligned}
$$
의 순서쌍 $(f, g)$를 채널 $W$의 메시지가 $M$개인 **채널 부호**(channel code)라 한다. $f$를 **부호화**(encoder), $g$를 **복호**(decoder)라 하고, $f(m)$을 메시지 $m$의 **부호어**(codeword)라 한다. $f$가 단사라고 가정하지 않는다. $n$이 자연수일 때 채널 $W^n$의 채널 부호, 곧 $f : \{1, \dots, M\} \to A^n$, $g : B^n \to \{1, \dots, M\}$의 쌍을 채널 $W$를 $n$번 쓰는 채널 부호라 한다.

**오류 확률.** $(f, g)$가 채널 $W$의 메시지가 $M$개인 채널 부호일 때, 메시지 $m$의 **오류 확률**을 $g(y) \ne m$인 $y \in B$ 전체에 걸친 합
$$
\operatorname{err}_m(f, g) = \sum_{\substack{y \in B \\ g(y) \ne m}} W(f(m), y)
$$
로 정하고, **평균 오류 확률**과 **최대 오류 확률**을 각각
$$
\begin{aligned}
&\operatorname{Err}(f, g) \\
&\quad = \frac{1}{M} \sum_{m \in \{1, \dots, M\}} \operatorname{err}_m(f, g), \\
&\operatorname{Err}_{\max}(f, g) \\
&\quad = \max\{\operatorname{err}_m(f, g) : 1 \le m \le M\}
\end{aligned}
$$
로 정한다. 어느 채널의 것인지는 늘 말로 밝힌다. 채널 $W$를 $n$번 쓰는 채널 부호에서는 $W$, $B$ 자리에 $W^n$, $B^n$이 온다.

**전송률.** 채널 $W$를 $n$번 쓰는, 메시지가 $M$개인 채널 부호의 **전송률**(rate)을 실수
$$
\frac{\ln M}{n}
$$
으로 정한다. 비트로 센 값은 이것을 $\ln 2$로 나눈 것이다.

다음이 성립한다. 아래에서 $(f, g)$는 채널 $W$의 메시지가 $M$개인 채널 부호이다.

1. (범위와 맞게 되찾을 확률)
   - (i) 모든 메시지 $m$에서 $\operatorname{err}_m(f, g)$는 $0$ 이상 $1$ 이하이고, $1 - \operatorname{err}_m(f, g)$는 $g(y) = m$인 $y \in B$ 전체에 걸친 $W(f(m), y)$의 합이다.
   - (ii) $0 \le \operatorname{Err}(f, g) \le \operatorname{Err}_{\max}(f, g) \le 1$이고 $\operatorname{Err}_{\max}(f, g) \le M \cdot \operatorname{Err}(f, g)$이다.
   - (iii)
     $$
     \begin{aligned}
     &1 - \operatorname{Err}(f, g) \\
     &\quad = \frac{1}{M} \sum_{y \in B} W\bigl(f(g(y)), y\bigr)
     \end{aligned}
     $$
     이다.
   - (iv) $M = 1$이면 $\operatorname{Err}(f, g) = \operatorname{Err}_{\max}(f, g) = 0$이다.
2. (확률공간으로 읽기) $\Omega = \{1, \dots, M\} \times B$이고 $(m, y) \in \Omega$에서 $\mu(m, y) = M^{-1}\,W(f(m), y)$라 하자. $(\Omega, \mu)$는 이산 확률공간이다. 그 확률을 $P$, $U(m, y) = m$, $Y(m, y) = y$라 하면 $U$는 $\{1, \dots, M\}$ 위의 균등 분포를 따르고
   $$
   \begin{aligned}
   &P(\{\omega \in \Omega : \\
   &\qquad\quad g(Y(\omega)) \ne U(\omega)\}) \\
   &\quad = \operatorname{Err}(f, g)
   \end{aligned}
   $$
   이다.
3. (오류가 없는 경우) $\operatorname{Err}(f, g) = 0$인 것은 정확히 $W(f(m), y) > 0$인 모든 메시지 $m$과 $y \in B$에서 $g(y) = m$일 때이다.
4. (같은 부호어) $m \ne m'$이고 $f(m) = f(m')$이면 $\operatorname{err}_m(f, g) + \operatorname{err}_{m'}(f, g) \ge 1$이고 $\operatorname{Err}(f, g) \ge 1/M$이다. 따라서 $\operatorname{Err}(f, g) < 1/M$이면 $f$는 단사이다.
5. (블록 부호와의 관계) $F$가 [[order-of-a-finite-field|유한체]]이고 $n$이 자연수이며 $f : \{1, \dots, M\} \to F^n$이 함수라 하자. 메시지의 부호어 전체의 집합 $C = f(\{1, \dots, M\})$은 $F$ 위의 길이 $n$인 [[block-code-and-minimum-distance|블록 부호]]이고, 그 부호어는 이 항목의 부호어 $f(1), \dots, f(M)$과 같은 것들이다. $1 \le |C| \le M$이고, $|C| = M$인 것은 정확히 $f$가 단사일 때이다. $k \ge 0$이 정수이고 $M = |F|^k$이면 전송률은 $(k/n) \ln |F|$이다.
6. (전송률의 범위) 채널 $W$를 $n$번 쓰는 채널 부호의 전송률은 $0$ 이상이고, $0$인 것은 정확히 $M = 1$일 때이다. $f : \{1, \dots, M\} \to A^n$이 단사이면 전송률은 $\ln |A|$ 이하이다.
:::

:::english
Channels, the channel $W^n$ of $n$ uses, and $A^n$ are as in the entry on finite channels and $n$ uses of a channel, and sums over finite sets are as in the entry on sums over a finite set. The natural logarithm $\ln$ is as in the entry on the natural logarithm, and the maximum of a nonempty finite set of reals is as in the entry on maxima and minima of finite sets. Below, $A$ and $B$ are nonempty finite sets, $W$ is a channel from $A$ to $B$, and $M$ is a natural number.

**Channel code.** The elements of $\{1, \dots, M\}$ are called **messages**. An ordered pair $(f, g)$ of functions
$$
\begin{aligned}
f &: \{1, \dots, M\} \to A, \\
g &: B \to \{1, \dots, M\}
\end{aligned}
$$
is called a **channel code** with $M$ messages for the channel $W$. We call $f$ the **encoder**, $g$ the **decoder**, and $f(m)$ the **codeword** of the message $m$. We do not assume that $f$ is injective. For a natural number $n$, a channel code for the channel $W^n$, that is, a pair $f : \{1, \dots, M\} \to A^n$, $g : B^n \to \{1, \dots, M\}$, is called a channel code using the channel $W$ $n$ times.

**Error probability.** For a channel code $(f, g)$ with $M$ messages for the channel $W$, the **error probability** of the message $m$ is the sum
$$
\operatorname{err}_m(f, g) = \sum_{\substack{y \in B \\ g(y) \ne m}} W(f(m), y)
$$
over all $y \in B$ with $g(y) \ne m$, and the **average error probability** and the **maximal error probability** are
$$
\begin{aligned}
&\operatorname{Err}(f, g) \\
&\quad = \frac{1}{M} \sum_{m \in \{1, \dots, M\}} \operatorname{err}_m(f, g), \\
&\operatorname{Err}_{\max}(f, g) \\
&\quad = \max\{\operatorname{err}_m(f, g) : 1 \le m \le M\}
\end{aligned}
$$
respectively. The channel in question is always stated in words. For a channel code using the channel $W$ $n$ times, $W^n$ and $B^n$ take the places of $W$ and $B$.

**Rate.** The **rate** of a channel code with $M$ messages using the channel $W$ $n$ times is the real number
$$
\frac{\ln M}{n}.
$$
The value counted in bits is this number divided by $\ln 2$.

The following hold, where $(f, g)$ is a channel code with $M$ messages for the channel $W$.

1. (Range and the probability of correct recovery)
   - (i) For every message $m$, $\operatorname{err}_m(f, g)$ is at least $0$ and at most $1$, and $1 - \operatorname{err}_m(f, g)$ is the sum of $W(f(m), y)$ over all $y \in B$ with $g(y) = m$.
   - (ii) $0 \le \operatorname{Err}(f, g) \le \operatorname{Err}_{\max}(f, g) \le 1$ and $\operatorname{Err}_{\max}(f, g) \le M \cdot \operatorname{Err}(f, g)$.
   - (iii)
     $$
     \begin{aligned}
     &1 - \operatorname{Err}(f, g) \\
     &\quad = \frac{1}{M} \sum_{y \in B} W\bigl(f(g(y)), y\bigr).
     \end{aligned}
     $$
   - (iv) If $M = 1$, then $\operatorname{Err}(f, g) = \operatorname{Err}_{\max}(f, g) = 0$.
2. (Reading as a probability space) Let $\Omega = \{1, \dots, M\} \times B$ and $\mu(m, y) = M^{-1}\,W(f(m), y)$ for $(m, y) \in \Omega$. Then $(\Omega, \mu)$ is a discrete probability space. If $P$ is its probability, $U(m, y) = m$ and $Y(m, y) = y$, then $U$ follows the uniform distribution on $\{1, \dots, M\}$ and
   $$
   \begin{aligned}
   &P(\{\omega \in \Omega : \\
   &\qquad\quad g(Y(\omega)) \ne U(\omega)\}) \\
   &\quad = \operatorname{Err}(f, g).
   \end{aligned}
   $$
3. (No errors) $\operatorname{Err}(f, g) = 0$ exactly when $g(y) = m$ for all messages $m$ and all $y \in B$ with $W(f(m), y) > 0$.
4. (Equal codewords) If $m \ne m'$ and $f(m) = f(m')$, then $\operatorname{err}_m(f, g) + \operatorname{err}_{m'}(f, g) \ge 1$ and $\operatorname{Err}(f, g) \ge 1/M$. Hence, if $\operatorname{Err}(f, g) < 1/M$, then $f$ is injective.
5. (Relation to block codes) Let $F$ be a finite field, $n$ a natural number, and $f : \{1, \dots, M\} \to F^n$ a function. The set $C = f(\{1, \dots, M\})$ of all codewords of messages is a block code of length $n$ over $F$, and its codewords are the same as the codewords $f(1), \dots, f(M)$ of this entry. We have $1 \le |C| \le M$, and $|C| = M$ exactly when $f$ is injective. If $k \ge 0$ is an integer and $M = |F|^k$, the rate is $(k/n) \ln |F|$.
6. (Range of the rate) The rate of a channel code using the channel $W$ $n$ times is at least $0$, and it is $0$ exactly when $M = 1$. If $f : \{1, \dots, M\} \to A^n$ is injective, the rate is at most $\ln |A|$.
:::

## 직관

보낼 것은 $M$개의 메시지 가운데 하나입니다. 채널은 글자를 잘못 전할 수 있으므로, 메시지마다 알맞은 부호어를 골라 그것을 보내고, 받는 쪽은 도착한 것을 보고 어느 메시지였는지 하나를 말합니다. 보내는 규칙이 $f$이고 되찾는 규칙이 $g$입니다. 둘 다 미리 정해 두며, 보내는 동안 바꾸지 않습니다.

$n$번 쓰는 채널에서 부호어는 길이 $n$인 열입니다. 부호어끼리 멀리 떨어뜨려 두면 몇 글자가 바뀌어도 구별할 수 있지만, 그 조건을 세게 걸수록 같은 길이의 부호어를 많이 두기는 어려워집니다. 전송률은 채널을 한 번 쓸 때마다 메시지의 개수의 로그가 얼마나 늘어나는지를 재는 수입니다. 메시지가 $M = 2^k$개이면 비트로 센 전송률은 $k/n$, 곧 채널을 한 번 쓸 때 보내는 비트 수입니다.

평균 오류 확률은 메시지를 똑같은 확률로 골랐을 때 잘못 되찾을 확률입니다((2)). 평균이 작아도 어떤 메시지의 오류 확률은 클 수 있습니다. 그래도 $M$배보다 크지는 않습니다((1)의 (ii)).

부호 이론 강의의 블록 부호는 부호어의 집합입니다. 이 항목의 채널 부호는 어느 메시지에 어느 부호어를 주는지와 되찾는 규칙까지 함께 적은 것이어서, 부호어의 집합은 그 일부만을 말합니다. 부호화가 단사라고 가정하지 않는 까닭은, 부호어를 무작위로 고르는 논법에서 같은 부호어가 두 번 나올 수 있기 때문입니다. 그런 채널 부호도 정의에 어긋나지 않고, (4)가 말하듯 평균 오류 확률이 $1/M$보다 작아질 수 없을 뿐입니다.

## 증명

:::idea
모두 유한 합의 셈이다. 행의 합이 $1$이라는 것으로 틀릴 확률과 맞을 확률을 바꾸고, 메시지와 받은 글자에 걸친 합의 순서를 바꾼다.
:::

:::hint
(1)의 (iii)에서는 $g(y) = m$인 쌍 $(m, y)$ 전체를 $y$로 매긴다. $y$마다 $m$은 $g(y)$ 하나뿐이다.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (5)"처럼 쓰고, $\operatorname{err}_m(f, g)$를 $\operatorname{err}_m$으로 줄여 쓴다.

**1의 증명.** (i) 채널의 값은 $0$ 이상이므로 합의 (4)의 (ii)에 의해 $\operatorname{err}_m \ge 0$이고, $g(y) = m$인 $y$에 걸친 합도 $0$ 이상이다. 합의 (5)의 (ii)에 의해 두 합을 더하면 $\sum_{y \in B} W(f(m), y) = 1$이므로 둘째 말이 나오고 $\operatorname{err}_m \le 1$이다.

(ii) $\{\operatorname{err}_1, \dots, \operatorname{err}_M\}$은 [[image-of-finite-set|유한집합의 상]]의 1에 의해 유한집합이고 공집합이 아니므로 최댓값 $\operatorname{Err}_{\max}(f, g)$가 정해진다. $0 \le \operatorname{err}_m \le \operatorname{Err}_{\max}(f, g)$를 $m$에 대해 더하고 $M$으로 나누면 합의 (4)의 (ii), (iv)에 의해 $0 \le \operatorname{Err}(f, g) \le \operatorname{Err}_{\max}(f, g)$이다. (i)에 의해 $\operatorname{Err}_{\max}(f, g) \le 1$이다. 합의 (5)의 (iii)에 의해 모든 $m$에서 $\operatorname{err}_m \le \sum_{m'} \operatorname{err}_{m'} = M \cdot \operatorname{Err}(f, g)$이므로 마지막 부등식이 나온다.

(iii) (i)을 $m$에 대해 더해 $M$으로 나누면 합의 (4)에 의해
$$
\begin{aligned}
&1 - \operatorname{Err}(f, g) \\
&\quad = \frac{1}{M} \sum_{m} \sum_{\substack{y \in B \\ g(y) = m}} W(f(m), y)
\end{aligned}
$$
이다. 안쪽 합의 항은 $g(y) = m$이므로 $W(f(g(y)), y)$이다. $g : B \to \{1, \dots, M\}$에 합의 (6)을 쓰면 이 이중 합은 $\sum_{y \in B} W(f(g(y)), y)$이다.

(iv) $M = 1$이면 $g(y) \ne 1$인 $y$가 없으므로 $\operatorname{err}_1$은 빈 합 $0$이다.

**2의 증명.** $\mu$의 값은 $0$ 이상이고, 합의 (7)에 의해 $\Omega$ 위의 합은
$$
\begin{aligned}
&\sum_{m} \sum_{y \in B} \frac{1}{M}\,W(f(m), y) \\
&\quad = \sum_{m} \frac{1}{M} = 1
\end{aligned}
$$
이다. [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 $(\Omega, \mu)$는 이산 확률공간이다. $P(U = m) = \sum_{y \in B} M^{-1} W(f(m), y) = 1/M$이므로 $U$는 균등 분포를 따른다. $g(y) \ne m$인 $(m, y)$ 전체의 확률은 합의 (6)을 첫째 성분에 쓰면 $\sum_{m} M^{-1} \operatorname{err}_m = \operatorname{Err}(f, g)$이다.

**3의 증명.** $\operatorname{Err}(f, g)$는 $0$ 이상인 수 $M^{-1} W(f(m), y)$를 $g(y) \ne m$인 쌍 $(m, y)$ 전체에 걸쳐 더한 것이다((2)). [[discrete-probability-space|이산 확률공간]]의 (2)에 의해 이것이 $0$인 것은 정확히 $g(y) \ne m$인 모든 $(m, y)$에서 $W(f(m), y) = 0$일 때이고, 채널의 값은 $0$ 이상이므로 이것은 $W(f(m), y) > 0$이면 $g(y) = m$이라는 것과 같다.

**4의 증명.** $a = f(m) = f(m')$이라 하자. $y \in B$마다 $g(y) \ne m$이거나 $g(y) \ne m'$이다. 그래서 $E = \{y \in B : g(y) \ne m\}$, $E' = \{y \in B : g(y) \ne m'\}$으로 두면 $B - E \subseteq E'$이고, 합의 (5)의 (ii), (iii)에 의해
$$
\begin{aligned}
1 &= \sum_{y \in E} W(a, y) + \sum_{y \in B - E} W(a, y) \\
&\le \sum_{y \in E} W(a, y) + \sum_{y \in E'} W(a, y) \\
&= \operatorname{err}_m + \operatorname{err}_{m'}
\end{aligned}
$$
이다. $\{m, m'\} \subseteq \{1, \dots, M\}$이고 오류 확률은 모두 $0$ 이상이므로 합의 (5)의 (iii)에 의해 $M \cdot \operatorname{Err}(f, g) \ge \operatorname{err}_m + \operatorname{err}_{m'} \ge 1$이다. 마지막 문장은 대우이다.

**5의 증명.** $C$는 $F^n$의 부분집합이므로 블록 부호의 정의에 의해 길이 $n$인 블록 부호이고 그 부호어는 $C$의 원소, 곧 $f(m)$들이다. [[image-of-finite-set|유한집합의 상]]의 1, 2에 의해 $|C| \le M$이고, 등호는 정확히 $f$가 단사일 때 성립한다. $f(1) \in C$이므로 $|C| \ge 1$이다. $M = |F|^k$이면 [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $\ln M = k \ln |F|$이다.

**6의 증명.** $M \ge 1$이고 [[natural-logarithm]]의 (1), (3)에 의해 $\ln M \ge \ln 1 = 0$이며 등호는 정확히 $M = 1$일 때 성립한다. $f$가 단사이면 [[image-of-finite-set|유한집합의 상]]의 2와 [[number-of-functions|함수의 개수]]의 (3)에 의해 $M = |f(\{1, \dots, M\})| \le |A^n| = |A|^n$이다. 로그의 성질의 (3)과 $\ln$의 순증가에 의해 $\ln M \le n \ln |A|$이고, $n$으로 나누면 된다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_2^n$의 원소 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로 줄여 쓴다.

:::example[세 번 되풀이하는 채널 부호]
오류가 $1/10$인 이진 대칭 채널을 $3$번 쓰고 $M = 2$라 합시다. $f(1) = 000$, $f(2) = 111$로 두고, $g(y)$는 $y$에 $1$이 둘 이상이면 $2$, 아니면 $1$로 둡니다. 메시지 $1$에서 틀리는 것은 두 자리 이상이 바뀔 때이므로 [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 (6)에 의해
$$
\begin{aligned}
\operatorname{err}_1(f, g) &= 3 \cdot \frac{1}{100} \cdot \frac{9}{10} + \frac{1}{1000} \\
&= \frac{7}{250}
\end{aligned}
$$
이고, 두 부호어의 구실이 같으므로 $\operatorname{err}_2(f, g)$도 같습니다. 평균과 최대 오류 확률은 모두 $0.028$이고, 전송률은 $(\ln 2)/3$, 비트로는 $1/3$입니다. 한 번만 보내면 오류 확률은 $0.1$, 전송률은 $1$비트입니다.
:::

:::example[평균과 최대가 다른 채널 부호]
오류가 $1/2$인 Z 채널을 한 번 쓰고 $M = 2$, $f(1) = 0$, $f(2) = 1$이라 합시다. $g(0) = 1$, $g(1) = 2$로 되찾으면, $0$은 늘 바르게 도착하므로 $\operatorname{err}_1(f, g) = 0$이고, $1$은 절반의 확률로 $0$이 되므로 $\operatorname{err}_2(f, g) = 1/2$입니다. 평균은 $1/4$, 최대는 $1/2$이고, (1)의 (ii)의 $\operatorname{Err}_{\max}(f, g) \le M \cdot \operatorname{Err}(f, g)$가 등호로 성립합니다.
:::

:::counterexample[단사이지만 오류를 줄일 수 없는 채널 부호]
오류가 $1/2$인 이진 대칭 채널을 한 번 쓰고 $M = 2$, $f(1) = 0$, $f(2) = 1$이라 합시다. $f$는 단사이지만 두 행이 같으므로 $W(f(g(y)), y)$는 $g$를 어떻게 잡아도 $1/2$이고, (1)의 (iii)에 의해 평균 오류 확률은 늘 $1/2$입니다. 부호어가 다르다는 것만으로는 메시지를 구별할 수 없습니다.
:::

## 확인 질문

:::check[$M = 3$이고 복호가 무엇을 받든 메시지 $1$을 낸다면 평균 오류 확률과 최대 오류 확률은 얼마인가?]
$\operatorname{err}_1(f, g) = 0$이고 $\operatorname{err}_2(f, g) = \operatorname{err}_3(f, g) = 1$이므로 평균은 $2/3$, 최대는 $1$입니다. 채널과 부호화가 무엇이든 같습니다.
:::

:::check[$M = 4$이고 네 메시지의 부호어가 모두 같으면 평균 오류 확률은 얼마인가?]
부호어를 $a$라 하면 (1)의 (iii)에 의해 $1 - \operatorname{Err}(f, g) = \frac{1}{4} \sum_{y \in B} W(a, y) = \frac{1}{4}$이므로 $3/4$입니다. (4)가 주는 아래쪽 어림 $1/4$보다 큽니다. (4)는 두 메시지의 부호어가 같다는 것만 쓰기 때문입니다.
:::
