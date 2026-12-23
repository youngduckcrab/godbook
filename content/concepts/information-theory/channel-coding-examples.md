---
title: 반복 부호와 해밍 부호로 보는 전송률
title_en: Rates of Repetition Codes and a Hamming Code
aliases: [반복 부호의 오류 확률, 해밍 부호의 오류 확률, 다수결 복호, majority decoding, error probability of a Hamming code]
kind: proposition
proof: full
field: information-theory
msc: ["94A24", "94B05"]
level: undergrad
summary: 이진 대칭 채널에서 길이가 홀수인 반복 부호와 길이 7 인 해밍 부호의 오류 확률을 정확히 구한다. 반복 부호는 길어질수록 오류 확률이 0 으로 가지만 전송률도 0 으로 간다. 오류가 1/10 인 채널에서 길이 7 인 해밍 부호의 전송률은 용량보다 크므로, 그 전송률을 지키면서 채널을 많이 써서 오류 확률을 0 에 가깝게 할 수는 없다.
requires: [function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, exponential-function, integers-modulo-n, binomial-coefficient, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, binomial-distribution, expectations-of-standard-distributions, variances-of-standard-distributions, chebyshev-inequality, hamming-distance, hamming-weight, hamming-ball-size, block-code-and-minimum-distance, block-code-examples, nearest-codeword-decoding, hamming-code, hamming-code-decoding, binary-hamming-code-examples, binary-entropy-function, discrete-memoryless-channel, capacity-of-symmetric-channels, channel-code-and-error-probability, maximum-likelihood-decoding, discarding-bad-messages, channel-coding-converse]
sources:
  - ref: infotheo-rocq-formalization
    loc: "ecc_classic/hamming_code.v:43–52, 929–935, 954–957, 1019–1021; ecc_classic/repcode.v:225–229, 234–238, 249–250; information_theory/binary_symmetric_channel.v:183"
    checked: original
    note: "이진 대칭 채널에서 해밍 부호의 평균 오류 확률이 1 − (1 − p)ⁿ − np(1 − p)ⁿ⁻¹ 이라는 것(1019줄)이 (2)의 (i)의 근거이다. 출처는 아무 길이의 이진 해밍 부호에서 p < 1/2 로 진술하고, 이 항목은 길이 7 하나를 0 이상 1 이하인 모든 오류에서 적는다. 메시지마다의 오류 확률을 오류가 두 자리 이상인 자리에 걸친 합으로 쓰는 것(954줄)도 증명의 첫 단계와 같다. 그 바탕이 되는, 복호가 틀리는 것은 정확히 오류가 두 자리 이상일 때라는 보조정리는 repair_failure(929줄)이다. 출처의 해밍 부호는 j번째 열이 j 의 이진 표기인 행렬로 정한다(43–52줄). 반복 부호의 다수결 복호(repcode.v:225줄)가 가장 가까운 부호어로 복호하는 것(249줄)이라는 진술의 근거이기도 하다. 출처의 다수결 복호는 1 의 개수가 꼭 절반이면 값을 내지 않으며, 이 항목은 길이가 홀수여서 그런 경우가 없다. 길이가 홀수이면 늘 값을 낸다는 것은 출처의 repair_odd(repcode.v:234줄)이다. (3)에서 쓰는 이진 대칭 채널의 용량은 출처의 BSC_capacity(binary_symmetric_channel.v:183줄)이고 밑이 2 인 로그로 적혀 있다."
  - ref: judson-abstract-algebra
    loc: "8.1절, Example 8.2, p.92–93; Example 8.4, p.94; Theorem 8.7, Example 8.8, p.95–96; 8.6절 연습문제 26, p.112–113"
    checked: original
    note: "세 번 되풀이하기는 Example 8.2 와 Example 8.4 에 있다. Example 8.2 는 네 비트 0110 을 세 번 되풀이해 보내는 것을 들고, 예시 '네 비트를 보내는 세 가지 방법'의 둘째 방법이 이와 같은 부호화이다. n 자리 가운데 정확히 k 자리가 틀릴 확률은 Theorem 8.7 이고, Example 8.8 은 500 자리를 보낼 때 틀린 자리가 0, 1, 2 개일 확률과 셋 이상일 확률을 어림한다. (1)과 (2)의 셈은 이것과 같은 발상이다. 연습문제 26 은 i번째 열이 i 의 이진 표기인 행렬로 해밍 부호를 정하며, (2)의 C₇ 이 그 꼴에서 행이 셋이고 열이 일곱인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이진 대칭 채널 $\operatorname{BSC}_e$와 $n$번 쓰는 채널은 [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 것이고, 채널 부호, 메시지, $\operatorname{err}_m$, $\operatorname{Err}$, $\operatorname{Err}_{\max}$, 전송률은 [[channel-code-and-error-probability|채널 부호와 오류 확률]]의 것이며, $\operatorname{Cap}(W)$는 [[channel-capacity|채널 용량]]의 것이다. $\mathbb{Z}_2^n$의 원소 $(a_1, \dots, a_n)$을 $a_1 \cdots a_n$으로도 쓴다. 이항계수 $C(n, j)$는 [[binomial-coefficient|이항계수]]의 것이고 실수로 본다.

**알파벳.** 채널 $\operatorname{BSC}_e$의 입력 알파벳과 출력 알파벳은 모두 집합 $\mathbb{Z}_2 = \{0, 1\}$이다. 부호 이론에서 $\mathbb{Z}_2$는 원소가 둘인 유한체이고, 길이 $n$인 블록 부호는 $\mathbb{Z}_2^n$의 부분집합이다. 그래서 블록 부호의 부호어 하나는 채널 $\operatorname{BSC}_e$를 $n$번 써서 그대로 보낼 수 있는 열이다. 체의 연산은 부호어를 정하고 되찾는 데 쓰고, 채널은 글자마다 따로 전한다.

아래에서 $e$는 $0 \le e \le 1$인 실수이다.

1. (반복 부호와 다수결) $k$가 $0$ 이상인 정수이고 $n = 2k + 1$이라 하자. $f(1) = 0 \cdots 0$, $f(2) = 1 \cdots 1$로 정한 $f : \{1, 2\} \to \mathbb{Z}_2^n$의 부호어 전체는 [[block-code-examples|블록 부호의 예]]의 (2)의 반복 부호 $R_n$이다. $y \in \mathbb{Z}_2^n$의 좌표 가운데 $1$이 $k$개 이하이면 $g(y) = 1$, $k + 1$개 이상이면 $g(y) = 2$로 정한다. $(f, g)$는 채널 $\operatorname{BSC}_e$를 $n$번 쓰는 채널 부호이고 전송률은 $(\ln 2)/n$이다.
   - (i) 두 메시지의 오류 확률이 같고
     $$
     \begin{aligned}
     &\operatorname{Err}(f, g) \\
     &= \operatorname{Err}_{\max}(f, g) \\
     &= \sum_{j=k+1}^{n} C(n, j) \\
     &\qquad\quad \cdot e^j (1 - e)^{n-j}
     \end{aligned}
     $$
     이다.
   - (ii) $0 \le e < 1/2$이면
     $$
     \operatorname{Err}(f, g) \le \frac{e(1 - e)}{n\,(1/2 - e)^2}
     $$
     이다.
   - (iii) $e = 1/10$이면 $n = 3$, $5$, $7$에서 $\operatorname{Err}(f, g)$는 차례로 $\dfrac{7}{250}$, $\dfrac{107}{12500}$, $\dfrac{341}{125000}$이다.
2. (길이 $7$인 해밍 부호) $C_7$을 [[binary-hamming-code-examples|해밍 부호의 예]]의 (2)의 해밍 부호라 하자. $C_7$의 부호어는 $16$개이다. $f : \{1, \dots, 16\} \to \mathbb{Z}_2^7$을 $f(\{1, \dots, 16\}) = C_7$인 단사라 하고, $y \in \mathbb{Z}_2^7$에 대하여 $g(y)$를 $f(m)$이 $C_7$에서 $y$에 가장 가까운 부호어인 메시지 $m$으로 정한다. 그런 $m$은 하나뿐이다. $(f, g)$는 채널 $\operatorname{BSC}_e$를 $7$번 쓰는 채널 부호이고 전송률은 $\frac{4}{7} \ln 2$이다.
   - (i) 모든 메시지 $m$에서
     $$
     \begin{aligned}
     &\operatorname{err}_m(f, g) \\
     &= 1 - (1 - e)^7 \\
     &\quad - 7e(1 - e)^6
     \end{aligned}
     $$
     이고, $\operatorname{Err}(f, g)$와 $\operatorname{Err}_{\max}(f, g)$도 이 값이다.
   - (ii) $0 < e < 1/2$이면 $g$는 $f$의 [[maximum-likelihood-decoding|최대 우도 복호]]이다. 따라서 모든 $g_1 : \mathbb{Z}_2^7 \to \{1, \dots, 16\}$에서 $\operatorname{Err}(f, g) \le \operatorname{Err}(f, g_1)$이다.
   - (iii) $e = 1/10$이면 $\operatorname{Err}(f, g) = \dfrac{93559}{625000}$이고, 이 값은 약 $0.1497$이다.
3. (용량과 견주기) $W = \operatorname{BSC}_{1/10}$이라 하자. $\operatorname{Cap}(W)$는 약 $0.3681$이고, 비트로는 약 $0.5310$이다.
   - (i) $\frac{1}{3} \ln 2 < \operatorname{Cap}(W) < \frac{4}{7} \ln 2$이다.
   - (ii) $\lambda$가 양의 실수이면 자연수 $N$이 있어, $n \ge N$인 모든 자연수 $n$과 $M \le \exp\bigl(\frac{n}{3} \ln 2\bigr)$인 모든 자연수 $M$에 대하여, 채널 $W$를 $n$번 쓰는 메시지가 $M$개인 채널 부호로서 최대 오류 확률이 $\lambda$ 이하인 것이 있다.
   - (iii) 채널 $W$를 $n$번 쓰는 채널 부호 $(f, g)$의 전송률이 $\frac{4}{7} \ln 2$ 이상이면
     $$
     \begin{aligned}
     &\operatorname{Err}(f, g) \\
     &\quad \ge 1 - \frac{7 \operatorname{Cap}(W)}{4 \ln 2} - \frac{7}{4n}
     \end{aligned}
     $$
     이다. $n \ge 50$이면 $\operatorname{Err}(f, g) > 0.035$이다.
:::

:::english
The binary symmetric channel $\operatorname{BSC}_e$ and the channel of $n$ uses are as in the entry on finite channels and $n$ uses of a channel, channel codes, messages, $\operatorname{err}_m$, $\operatorname{Err}$, $\operatorname{Err}_{\max}$ and the rate are as in the entry on channel codes and error probability, and $\operatorname{Cap}(W)$ is as in the entry on channel capacity. An element $(a_1, \dots, a_n)$ of $\mathbb{Z}_2^n$ is also written $a_1 \cdots a_n$. The binomial coefficient $C(n, j)$ is as in the entry on binomial coefficients and is regarded as a real number.

**Alphabets.** The input alphabet and the output alphabet of the channel $\operatorname{BSC}_e$ are both the set $\mathbb{Z}_2 = \{0, 1\}$. In coding theory $\mathbb{Z}_2$ is the finite field with two elements, and a block code of length $n$ is a subset of $\mathbb{Z}_2^n$. So a codeword of a block code is a string that can be sent as it is by using the channel $\operatorname{BSC}_e$ $n$ times. The field operations serve to define and to recover codewords; the channel transmits each letter separately.

Below, $e$ is a real number with $0 \le e \le 1$.

1. (Repetition codes and majority vote) Let $k$ be an integer with $k \ge 0$ and $n = 2k + 1$. The set of codewords of $f : \{1, 2\} \to \mathbb{Z}_2^n$ given by $f(1) = 0 \cdots 0$, $f(2) = 1 \cdots 1$ is the repetition code $R_n$ of (2) of the entry on examples of block codes. For $y \in \mathbb{Z}_2^n$, put $g(y) = 1$ if at most $k$ coordinates of $y$ are $1$, and $g(y) = 2$ if at least $k + 1$ are. Then $(f, g)$ is a channel code using the channel $\operatorname{BSC}_e$ $n$ times, and its rate is $(\ln 2)/n$.
   - (i) The error probabilities of the two messages are equal and
     $$
     \begin{aligned}
     &\operatorname{Err}(f, g) \\
     &= \operatorname{Err}_{\max}(f, g) \\
     &= \sum_{j=k+1}^{n} C(n, j) \\
     &\qquad\quad \cdot e^j (1 - e)^{n-j}.
     \end{aligned}
     $$
   - (ii) If $0 \le e < 1/2$, then
     $$
     \operatorname{Err}(f, g) \le \frac{e(1 - e)}{n\,(1/2 - e)^2}.
     $$
   - (iii) If $e = 1/10$, then for $n = 3$, $5$, $7$ the value of $\operatorname{Err}(f, g)$ is $\dfrac{7}{250}$, $\dfrac{107}{12500}$, $\dfrac{341}{125000}$, respectively.
2. (The Hamming code of length $7$) Let $C_7$ be the Hamming code of (2) of the entry on examples of binary Hamming codes. It has $16$ codewords. Let $f : \{1, \dots, 16\} \to \mathbb{Z}_2^7$ be an injection with $f(\{1, \dots, 16\}) = C_7$, and for $y \in \mathbb{Z}_2^7$ let $g(y)$ be the message $m$ such that $f(m)$ is the codeword of $C_7$ nearest to $y$. There is exactly one such $m$. Then $(f, g)$ is a channel code using the channel $\operatorname{BSC}_e$ $7$ times, and its rate is $\frac{4}{7} \ln 2$.
   - (i) For every message $m$,
     $$
     \begin{aligned}
     &\operatorname{err}_m(f, g) \\
     &= 1 - (1 - e)^7 \\
     &\quad - 7e(1 - e)^6,
     \end{aligned}
     $$
     and $\operatorname{Err}(f, g)$ and $\operatorname{Err}_{\max}(f, g)$ have the same value.
   - (ii) If $0 < e < 1/2$, then $g$ is a maximum-likelihood decoder of $f$. Hence $\operatorname{Err}(f, g) \le \operatorname{Err}(f, g_1)$ for every $g_1 : \mathbb{Z}_2^7 \to \{1, \dots, 16\}$.
   - (iii) If $e = 1/10$, then $\operatorname{Err}(f, g) = \dfrac{93559}{625000}$, which is about $0.1497$.
3. (Comparison with the capacity) Let $W = \operatorname{BSC}_{1/10}$. Then $\operatorname{Cap}(W)$ is about $0.3681$, or about $0.5310$ in bits.
   - (i) $\frac{1}{3} \ln 2 < \operatorname{Cap}(W) < \frac{4}{7} \ln 2$.
   - (ii) If $\lambda$ is a positive real number, then there is a natural number $N$ such that for all natural numbers $n \ge N$ and all natural numbers $M \le \exp\bigl(\frac{n}{3} \ln 2\bigr)$ there is a channel code with $M$ messages using the channel $W$ $n$ times whose maximal error probability is at most $\lambda$.
   - (iii) If the rate of a channel code $(f, g)$ using the channel $W$ $n$ times is at least $\frac{4}{7} \ln 2$, then
     $$
     \begin{aligned}
     &\operatorname{Err}(f, g) \\
     &\quad \ge 1 - \frac{7 \operatorname{Cap}(W)}{4 \ln 2} - \frac{7}{4n}.
     \end{aligned}
     $$
     If $n \ge 50$, then $\operatorname{Err}(f, g) > 0.035$.
:::

## 직관

오류를 줄이는 가장 쉬운 방법은 같은 글자를 여러 번 보내고 다수결로 정하는 것입니다. 오류가 $1/2$보다 작으면 되풀이하는 횟수를 늘릴수록 오류 확률의 어림이 $0$으로 갑니다. 그 대신 글자 하나를 전하는 데 채널을 $n$번 쓰므로 전송률이 $1/n$비트로 줄어듭니다. 이 방법만 알면 오류를 줄이려면 전송률을 $0$까지 낮춰야 한다고 여기기 쉽습니다.

[[channel-coding-theorem|채널 부호화 정리]]는 그럴 필요가 없다고 말합니다. 오류가 $1/10$인 채널에서는 $1/3$비트의 전송률을 지키면서 오류 확률을 원하는 만큼 줄일 수 있습니다. 세 번 되풀이하는 것도 전송률이 $1/3$비트이지만 오류 확률은 $0.028$에 머뭅니다. 정리가 약속하는 채널 부호는 긴 열을 한꺼번에 부호화하는 것이고, 정리는 그 모습을 보여 주지 않습니다.

길이 $7$인 해밍 부호는 네 비트를 일곱 자리에 실어 한 자리의 오류를 고칩니다. 전송률 $4/7$비트는 이 채널의 용량 $0.531$비트보다 큽니다. 그래서 이 전송률을 지키는 채널 부호는 아무리 길게 만들어도 오류 확률이 $0$에 가까워지지 못합니다. 이것은 $n$이 클 때의 말입니다. 길이 $7$에서의 오류 확률 $0.1497$은 용량과 견주어 얻은 것이 아니라 두 자리 이상 틀릴 확률을 직접 센 것입니다.

## 증명

:::idea
받은 열의 확률은 보낸 부호어와의 해밍 거리만으로 정해진다. 반복 부호는 $k + 1$자리 이상 틀릴 때, $C_7$은 두 자리 이상 틀릴 때 정확히 틀린다. 거리가 $j$인 열의 개수를 세어 더한다. 용량과의 비교는 정수의 거듭제곱의 비교로 바꾼다.
:::

:::hint
(1)의 (ii)는 이항분포에 체비쇼프 부등식을 쓴다. $j \ge k + 1$이면 $j - ne \ge n(1/2 - e)$이다.
:::

:::hint
$\operatorname{h}(1/10) = \ln 10 - \frac{9}{5} \ln 3$이다.
:::

:::proof
$e^j(1 - e)^{n-j}$에서 $0^0 = 1$이다. $x, y \in \mathbb{Z}_2^n$이고 $j = d_{\mathrm{H}}(x, y)$가 [[hamming-distance|해밍 거리]]이면 [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 (6)에 의해 채널 $\operatorname{BSC}_e$를 $n$번 쓰는 채널의 $(x, y)$에서의 값은 $e^j(1 - e)^{n-j}$이다. [[hamming-ball-size|해밍 공의 원소의 개수]]의 (1)에 의해 $d_{\mathrm{H}}(x, y) = j$인 $y$는 $C(n, j)$개이다. 이 둘을 (가)라 하자.

**1의 증명.** 모든 좌표가 같은 단어는 $0 \cdots 0$과 $1 \cdots 1$이므로 부호어 전체는 $R_n$이다. 메시지가 둘이므로 전송률은 $(\ln 2)/n$이다.

(i) $y$의 좌표 가운데 $1$의 개수를 $s$라 하면 $d_{\mathrm{H}}(f(1), y) = s$이고 $d_{\mathrm{H}}(f(2), y) = n - s$이다. $g(y) \ne 1$인 것은 정확히 $s \ge k + 1$일 때이다. $g(y) \ne 2$인 것은 정확히 $s \le k$, 곧 $n - s \ge k + 1$일 때이다. 그러므로 어느 메시지 $m$에서나 $g(y) \ne m$인 것은 정확히 $d_{\mathrm{H}}(f(m), y) \ge k + 1$일 때이다. (가)를 써서 거리마다 나누어 더하면([[sum-over-a-finite-set|유한집합 위의 합]]의 (6), (4)의 (iv)) $\operatorname{err}_1(f, g)$와 $\operatorname{err}_2(f, g)$가 모두 진술의 합이다.

(ii) $\{0, \dots, n\}$과 그 위의 이항분포 $b_{n,e}$가 이루는 이산 확률공간의 확률을 $P$라 하고, $S(j) = j$인 확률변수를 $S$라 하자. $S$는 $b_{n,e}$를 따르므로 [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1)의 (i)과 [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)에 의해 기댓값은 $ne$, 분산은 $ne(1 - e)$이다. [[binomial-distribution|베르누이 분포와 이항분포]]의 정의와 (i)에 의해 $\operatorname{Err}(f, g) = P(S \ge k + 1)$이다. $j \ge k + 1$이면 $j > n/2$이므로
$$
j - ne > n\Bigl(\frac{1}{2} - e\Bigr) > 0
$$
이다. [[properties-of-probability|확률의 기본 성질]]의 (1)과 [[chebyshev-inequality|체비쇼프 부등식]]의 (1)에 의해
$$
\begin{aligned}
&P(S \ge k + 1) \\
&\quad \le P\bigl(|S - ne| \ge n(1/2 - e)\bigr) \\
&\quad \le \frac{ne(1 - e)}{n^2(1/2 - e)^2}
\end{aligned}
$$
이다.

(iii) (i)의 식에 넣는다. $n = 3$이면
$$
\begin{aligned}
\frac{3 \cdot 9 + 1}{10^3} &= \frac{28}{1000} \\
&= \frac{7}{250}
\end{aligned}
$$
이고, $n = 5$이면
$$
\begin{aligned}
&\frac{10 \cdot 81 + 5 \cdot 9 + 1}{10^5} \\
&\quad = \frac{856}{100000} = \frac{107}{12500}
\end{aligned}
$$
이고, $n = 7$이면
$$
\begin{aligned}
&\frac{35 \cdot 729 + 21 \cdot 81 + 7 \cdot 9 + 1}{10^7} \\
&\quad = \frac{27280}{10^7} = \frac{341}{125000}
\end{aligned}
$$
이다.

**2의 증명.** 해밍 부호의 예의 (2)의 (ii)에 의해 $|C_7| = 16$이므로, 그런 단사 $f$가 있고 전송률은 $\frac{1}{7} \ln 16 = \frac{4}{7} \ln 2$이다. $C_7 = \operatorname{Ker} T_{B_3}$이고 $B_3$은 [[hamming-code|해밍 부호]]의 (4)의 (ii)에 의해 해밍 행렬이다. [[hamming-code-decoding|해밍 부호의 복호]]의 (1)에 의해 $C_7$에서 $y$에 가장 가까운 부호어는 $\operatorname{dec}_{B_3}(y)$ 하나뿐이고, 이것은 $d_{\mathrm{H}}(y, c) \le 1$인 하나뿐인 $c \in C_7$이다. 따라서 $g$가 정해지고, $g(y) = m$인 것은 정확히 $d_{\mathrm{H}}(f(m), y) \le 1$일 때이다.

(i) [[channel-code-and-error-probability|채널 부호와 오류 확률]]의 (1)의 (i)과 (가)에 의해 $1 - \operatorname{err}_m(f, g)$는 거리가 $0$과 $1$인 $y$에 걸친 합
$$
(1 - e)^7 + 7e(1 - e)^6
$$
이다. 이 값은 $m$에 달리지 않으므로 평균과 최댓값도 같다.

(ii) $g$의 정의와 [[maximum-likelihood-decoding|최대 우도 복호]]의 (4)의 (i)에 의해 $g$는 $f$의 최대 우도 복호이고, 같은 항목의 (2)에 의해 모든 복호 가운데 평균 오류 확률이 가장 작다.

(iii) $e = 1/10$이면
$$
\begin{aligned}
&(1 - e)^7 + 7e(1 - e)^6 \\
&\quad = \frac{9^6\,(9 + 7)}{10^7} = \frac{8503056}{10^7}
\end{aligned}
$$
이고, $1$에서 빼면 $\frac{1496944}{10^7} = \frac{93559}{625000}$이다.

**3의 증명.** [[binary-entropy-function|이진 엔트로피 함수]]의 정의와 [[laws-of-logarithm|로그의 성질]]의 (1)–(3)에 의해
$$
\begin{aligned}
\operatorname{h}(1/10) &= \tfrac{1}{10} \ln 10 + \tfrac{9}{10} \ln \tfrac{10}{9} \\
&= \ln 10 - \tfrac{9}{5} \ln 3
\end{aligned}
$$
이고, [[capacity-of-symmetric-channels|대칭 채널의 용량]]의 (4)에 의해 $\operatorname{Cap}(W) = \ln 2 - \operatorname{h}(1/10)$이다. 소수로 계산하면 $\operatorname{Cap}(W) \approx 0.3681$, $\operatorname{Cap}(W)/\ln 2 \approx 0.5310$이다.

(i) $\operatorname{Cap}(W) < \frac{4}{7} \ln 2$인 것은 정확히 $\operatorname{h}(1/10) > \frac{3}{7} \ln 2$일 때이다. 양변에 $35$를 곱하고 정리하면 이것은 $35 \ln 10 > 63 \ln 3 + 15 \ln 2$이고, [[natural-logarithm|자연로그]]의 (3)에 의해 정확히 $10^{35} > 3^{63} \cdot 2^{15}$일 때이다. $3^{63} < 1.2 \cdot 10^{30}$이고 $2^{15} < 4 \cdot 10^4$이므로 오른쪽은 $4.8 \cdot 10^{34}$보다 작고, 부등식이 성립한다.

$\frac{1}{3} \ln 2 < \operatorname{Cap}(W)$인 것은 정확히 $\operatorname{h}(1/10) < \frac{2}{3} \ln 2$일 때이다. 양변에 $30$을 곱하고 정리하면 이것은 $30 \ln 10 < 54 \ln 3 + 20 \ln 2$이고, 정확히 $10^{30} < 3^{54} \cdot 2^{20}$일 때이다. $3^{54} > 5 \cdot 10^{25}$이고 $2^{20} > 10^6$이므로 오른쪽은 $5 \cdot 10^{31}$보다 크고, 부등식이 성립한다.

(ii) (i)에 의해 $R = \frac{1}{3} \ln 2$는 $0 \le R < \operatorname{Cap}(W)$를 만족하므로 [[discarding-bad-messages|최대 오류 확률 꼴]]의 (3)을 쓴다.

(iii) 메시지가 $M$개라 하고 $R = \frac{4}{7} \ln 2$로 두면, 가정은 $\ln M \ge nR$, 곧 $M \ge \exp(nR)$이다. [[channel-coding-converse|채널 부호화 정리의 역]]의 (2)에 넣으면 첫 부등식이 나온다. $\operatorname{Cap}(W)/\ln 2 < 0.5311$이므로 $1 - \frac{7}{4} \cdot 0.5311 > 0.0705$이고, $n \ge 50$이면 $\frac{7}{4n} \le 0.035$이다. 따라서 $\operatorname{Err}(f, g) > 0.035$이다.
:::

## 예시와 반례

:::example[네 비트를 보내는 세 가지 방법]
채널 $\operatorname{BSC}_{1/10}$으로 네 비트를 보내고, 네 비트를 모두 맞게 받지 못하면 틀린 것으로 칩시다. 그대로 보내면 채널을 $4$번 쓰고 틀릴 확률은 $1 - (9/10)^4 = 0.3439$입니다. 비트마다 세 번씩 되풀이하면 채널을 $12$번 쓰고 틀릴 확률은 $1 - (243/250)^4 \approx 0.1074$입니다. $C_7$을 쓰면 채널을 $7$번 쓰고 틀릴 확률은 약 $0.1497$입니다.
:::

:::example[해밍 부호를 이어 쓰기]
$C_7$의 채널 부호로 네 비트씩 $l$번 이어서 보내면 채널을 $7l$번 쓰고 전송률은 그대로 $\frac{4}{7} \ln 2$입니다. $l$덩어리를 모두 맞게 받지 못할 확률은 $1 - (0.8503056)^l$이고, $l = 2$이면 약 $0.277$, $l = 10$이면 약 $0.802$입니다. 이어 쓰기만 하면 오류 확률이 커집니다. (3)의 (iii)은 이 전송률에서 $n$이 $50$ 이상이면 다른 어떤 채널 부호로도 오류 확률을 $0.035$ 이하로 줄일 수 없다고 말합니다.
:::

:::counterexample[오류가 1/2보다 큰 채널의 다수결]
$e = 9/10$, $n = 3$이면 (1)의 (i)의 값은 $243/250 = 0.972$입니다. 다수결은 한 번만 보낼 때의 $0.9$보다도 자주 틀립니다. (1)의 (ii)에서 $e < 1/2$라는 가정을 빼고 $1/2 - e$의 제곱에 그대로 넣으면 오른쪽이 $3/16$이 되어 부등식이 거짓입니다. 이런 채널에서는 다수결의 답을 뒤집으면 됩니다.
:::

## 확인 질문

:::check[(3)의 (iii)을 길이 $7$인 해밍 부호 자신에 쓰면 무엇을 얻는가?]
얻는 것이 없습니다. $n = 7$이면 오른쪽이 약 $-0.179$이기 때문입니다. 전송률이 용량보다 크다는 사실은 $n$이 클 때 오류 확률이 $0$에 가까워지지 못하게 합니다. $n = 7$일 때 이 채널 부호가 얼마나 자주 틀리는지는 (2)처럼 따로 셉니다.
:::

:::check[$e = 1/2$이면 (2)의 (i)의 값은 얼마인가?]
$1 - 8 \cdot 2^{-7} = 15/16$입니다. 용량이 $0$인 채널에서 메시지가 $16$개인 채널 부호의 평균 오류 확률이 $1 - 1/16$이라는 [[channel-coding-converse|채널 부호화 정리의 역]]의 (4)와 맞습니다.
:::

:::check[반복 부호의 전송률이 용량보다 큰 경우가 있는가?]
$\operatorname{BSC}_{1/10}$에서는 $n = 1$일 때 그렇습니다. 전송률이 $1$비트이고 용량은 약 $0.531$비트입니다. $n = 3$부터는 $1/n$비트가 용량보다 작습니다.
:::
