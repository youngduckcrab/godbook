---
title: 공격자와 응답자
title_en: Adversaries with Queries
aliases: [공격자, 응답자, 조언이 있는 공격자, 공격자의 크기, 질문 수, 무작위 공격자, 중계자, 대화 기록, adversary, oracle adversary, nonuniform adversary, responder, transcript, simulation of an oracle, fundamental lemma of game playing]
kind: definition
field: computer-science
msc: ["94A60", "68Q06"]
level: undergrad
summary: 비밀을 지닌 쪽을 응답자, 여는 단어를 읽고 질문을 몇 번 한 뒤 답을 내는 쪽을 공격자라 하고, 공격자의 힘을 불 회로의 게이트의 개수와 질문의 횟수로 잰다. 미리 적어 둔 조언과 기억은 공짜이다. 이렇게 하면 동전을 던지는 공격자가 더 세지 않고, 공격자 둘을 이어 붙일 때 크기가 그대로 더해진다. 단어를 견주거나 고르는 일에 드는 게이트의 수도 표로 정리한다.
requires: [boolean-circuit, discrete-probability-space, properties-of-probability, uniform-distribution, random-variable-and-its-distribution, sum-over-a-finite-set, real-number-arithmetic, order-properties-of-reals, mathematical-induction]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "2.1절(Semantic Security) 가운데 Definition 4 앞의 문단, p. 9; 2.3절(Security against Chosen Plaintext Attack) 가운데 Definition 12 앞의 문단, p. 13"
    checked: original
    note: "공격자의 복잡도를 게이트의 개수로 재고, 질문을 할 수 있는 알고리즘에서는 질문 한 번을 시간 1 로 센다. 이 항목은 게이트의 개수와 질문의 횟수를 따로 적고 질문을 크기에 넣지 않는다. 공격자를 상태 단어를 넘겨주는 회로의 열로 적는 꼴은 이 항목이 정한 것이다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Appendix: The computational model, lec_02_computational-security.md:807 (#randprogdef), 822 (Advanced note: non uniformity)"
    checked: original
    note: "무작위 비트를 내는 게이트를 더한 직선 프로그램으로 계산을 재고, 프로그램에 상수를 박아 넣는 것을 허락한다. 이 항목에는 무작위 게이트가 없고, 무작위 공격자를 공격자의 모임으로 정한 뒤 (1)에서 하나로 고정한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
수는 $0$ 이상인 정수이다. 회로와 그 크기, $\{0, 1\}^n$은 [[boolean-circuit|불 회로]]의 것이고, 두 단어 $x$, $y$를 이은 단어를 $xy$로 쓴다. 표본공간이 유한집합인 [[discrete-probability-space|이산 확률공간]]을 이 강의에서는 **유한 확률공간**이라 하고 그 확률을 $P$로 쓴다. $x, y \in \{0, 1\}^n$일 때, $i$번째 글자가 $x(i) \ne y(i)$이면 $1$이고 아니면 $0$인 길이 $n$인 단어를 $x \oplus y$로 쓴다.

**응답자.** $n, a, b \ge 1$과 $q$가 수라 하자. 꼴이 $(n, a, b)$이고 질문을 $q$번까지 받는 **응답자**(responder) $\mathcal{R}$는 유한 확률공간 $(\Omega, m)$과 다음 함수들로 이루어진다.
$$
\begin{aligned}
R_0 &: \Omega \to \{0, 1\}^n, \\
R_i &: \Omega \times (\{0, 1\}^a)^i \to \{0, 1\}^b \\
&\qquad (1 \le i \le q)
\end{aligned}
$$
$R_0(\omega)$를 **여는 단어**, $R_i(\omega; x_1, \dots, x_i)$를 질문 $x_1, \dots, x_i$를 차례로 받았을 때의 $i$번째 **답**이라 한다. 답은 앞의 질문에도 달려 있을 수 있다. 미리 알려 줄 것이 없으면 $n = 1$, $R_0(\omega) = 0$으로 둔다. 질문의 종류가 여럿이면 질문의 처음 몇 글자로 종류를 나타내고, 길이가 남는 자리는 무시한다.

**공격자.** $c \ge 1$과 $\ell$도 수라 하자. 꼴이 $(n, a, b)$이고 질문을 $q$번 하며 출력의 길이가 $c$인 **공격자**(adversary)는 단어 $\sigma_0 \in \{0, 1\}^{\ell}$과 회로 $q + 1$개로 된 묶음
$$
\mathcal{A} = (\sigma_0; C_1, \dots, C_{q+1})
$$
로서, 회로의 입력과 출력의 개수가 다음과 같은 것이다.

| 회로 | 입력 | 출력 |
|---|---|---|
| $C_1$ | $\ell + n$ | $q \ge 1$이면 $\ell + a$, $q = 0$이면 $c$ |
| $C_i$ ($2 \le i \le q$) | $\ell + b$ | $\ell + a$ |
| $C_{q+1}$ ($q \ge 1$) | $\ell + b$ | $c$ |

$\sigma_0$을 **조언**(advice), $\ell$을 상태의 길이라 한다. 회로 $C_1, \dots, C_{q+1}$의 크기의 합을 $\mathcal{A}$의 **크기**(size)라 한다. 조언과 상태의 길이는 크기에 세지 않고, 질문의 횟수는 따로 적는다.

**실행.** $\mathcal{A}$를 질문을 $q$번 이상 받는 같은 꼴의 응답자 $\mathcal{R}$와 $\omega \in \Omega$에서 실행한다는 것은 $y_0 = R_0(\omega)$로 두고 $i = 1, \dots, q$에서 차례로
$$
\begin{aligned}
\sigma_i x_i &= C_i(\sigma_{i-1} y_{i-1}), \\
y_i &= R_i(\omega; x_1, \dots, x_i)
\end{aligned}
$$
를 구한 뒤($|\sigma_i| = \ell$, $|x_i| = a$) $z = C_{q+1}(\sigma_q y_q)$를 내는 것이다. $z$를 $\mathcal{A}^{\mathcal{R}}(\omega)$로 쓰고 **출력**이라 한다. $\mathcal{A}^{\mathcal{R}}$는 $\Omega$에서 $\{0, 1\}^c$로 가는 함수이다. 열
$$
\operatorname{tr}_{\mathcal{A}}^{\mathcal{R}}(\omega) = (y_0, x_1, y_1, \dots, x_q, y_q)
$$
를 **대화 기록**(transcript)이라 한다. $\omega$, 대화 기록, 출력을 차례로 적은 묶음들의 집합 $W$를 **판정**이라 하고, $(\omega, \operatorname{tr}_{\mathcal{A}}^{\mathcal{R}}(\omega), \mathcal{A}^{\mathcal{R}}(\omega)) \in W$일 확률을 $\mathcal{A}$가 $\mathcal{R}$에서 $W$를 이룰 확률이라 한다.

**무작위 공격자.** $(\Theta, \mu)$가 유한 확률공간이고, $\theta \in \Theta$마다 꼴, 질문의 횟수, 출력의 길이가 모두 같은 공격자 $\mathcal{A}_\theta$가 정해져 있으면 $(\mathcal{A}_\theta)_{\theta \in \Theta}$를 **무작위 공격자**라 한다. 모든 $\mathcal{A}_\theta$의 크기가 $s$ 이하이면 크기가 $s$ 이하라고 한다. $\mathcal{R}$에서의 실행은 $(\omega, \theta)$의 확률 질량이 $m(\omega)\mu(\theta)$인 $\Omega \times \Theta$ 위에서 하고, $(\omega, \theta)$에서는 $\mathcal{A}_\theta$를 $\omega$에서 실행한다.

**중계자.** $\mathcal{R}'$이 꼴이 $(n', a', b')$인 응답자라 하자. $\mathcal{R}'$에게 묻는 **중계자**(intermediary) $\mathcal{S}$는 단어 $\tau_0 \in \{0, 1\}^t$, 수 $k_0, \dots, k_{q+1}$, 그리고 $0 \le j \le q + 1$, $1 \le i \le k_j + 1$인 회로 $S_{j,i}$로 이루어진다. 중계자는 꼴이 $(n, a, b)$인 공격자와 마주 앉아 구간 $j = 0, 1, \dots, q + 1$을 차례로 지난다. 구간 $j$에서 단어 $w_j$를 받아 $\mathcal{R}'$에게 $k_j$번 묻고 단어 $v_j$를 낸다.

| 구간 | 받는 $w_j$ | 내는 $v_j$ |
|---|---|---|
| $j = 0$ | $\mathcal{R}'$의 여는 단어 | 여는 단어 $y_0$ |
| $1 \le j \le q$ | 질문 $x_j$ | 답 $y_j$ |
| $j = q + 1$ | 출력 $z$ | 고친 출력 $z'$ |

$S_{j,1}$은 지금의 상태(길이 $t$, 처음에는 $\tau_0$)와 $w_j$를 읽고, $i \ge 2$이면 $S_{j,i}$는 상태와 $\mathcal{R}'$의 마지막 답을 읽는다. $i \le k_j$이면 $S_{j,i}$는 다음 상태와 $\mathcal{R}'$에게 할 질문을 쓰고, $S_{j,k_j+1}$은 다음 상태와 $v_j$를 쓴다. 다만 맨 끝의 회로는 $z'$만 쓴다. 모든 $S_{j,i}$의 크기의 합 $T$를 $\mathcal{S}$의 크기, $k = k_0 + \cdots + k_{q+1}$을 질문의 횟수라 한다.

$\mathcal{R}'$이 질문을 $k$번 이상 받으면, $0 \le j \le q$에서 $\omega$와 $x_1, \dots, x_j$로 정해지는 $v_j$를 $R_j(\omega; x_1, \dots, x_j)$로 하는 응답자가 정해진다. 표본공간은 $\mathcal{R}'$의 것과 같다. 이 응답자를 $\mathcal{S}^{\mathcal{R}'}$로 쓴다. 공격자 $\mathcal{A}$를 $\mathcal{S}^{\mathcal{R}'}$과 $\omega$에서 실행하고 그 출력을 구간 $q + 1$에 넣어 얻는 $z'$을 $(\mathcal{A} \circ \mathcal{S})^{\mathcal{R}'}(\omega)$로 쓴다. $k_{q+1} = 0$이고 마지막 회로가 $z$를 그대로 내면 출력을 고치지 않는다고 하고, 이때 $z' = z$이다.

다음이 성립한다. $\mathcal{R}$, $\mathcal{R}'$은 응답자이고, 함께 쓰는 공격자와 꼴이 맞으며 질문을 충분히 많이 받는다고 한다.

1. (동전 고정하기) $(\mathcal{A}_\theta)_{\theta \in \Theta}$가 무작위 공격자, $W$, $W'$이 판정이라 하자. $\mathcal{A}_\theta$가 $\mathcal{R}$에서 $W$를 이룰 확률을 $p(\theta)$, $\mathcal{R}'$에서 $W'$을 이룰 확률을 $p'(\theta)$라 하고, 무작위 공격자가 $\mathcal{R}$에서 $W$를, $\mathcal{R}'$에서 $W'$을 이룰 확률을 $\bar{p}$, $\bar{p}'$이라 하자. 그러면 $\bar{p} = \sum_{\theta \in \Theta} \mu(\theta)p(\theta)$이고, 다음을 만족하는 $\theta$가 각각 있다. (i) $p(\theta) \ge \bar{p}$. (ii) $p(\theta) - p'(\theta) \ge \bar{p} - \bar{p}'$. (iii) $|p(\theta) - p'(\theta)| \ge |\bar{p} - \bar{p}'|$.
2. (이어 붙이기) $\mathcal{A}$가 크기가 $s$이고 질문을 $q$번 하는 공격자, $\mathcal{S}$가 크기가 $T$이고 질문을 $k$번 하는 위와 같은 중계자이면, 크기가 $s + T$이고 질문을 $k$번 하는 공격자 $\mathcal{B}$로서 $\mathcal{R}'$이 무엇이든 모든 $\omega$에서
   $$
   \mathcal{B}^{\mathcal{R}'}(\omega) = (\mathcal{A} \circ \mathcal{S})^{\mathcal{R}'}(\omega)
   $$
   인 것이 있다. 유한 확률공간 $\Theta$의 $\theta$마다 $k_0, \dots, k_{q+1}$이 같고 크기가 $T$ 이하인 중계자 $\mathcal{S}_\theta$가 정해져 있으면, $\theta$마다 이렇게 얻은 $\mathcal{B}_\theta$는 크기가 $s + T$ 이하인 무작위 공격자이다. 출력을 고치지 않는다면 이것을 $\mathcal{R}'$에서 실행한 출력은, $\Omega \times \Theta$를 표본공간으로 하고 $(\omega, \theta)$에서 $\mathcal{S}_\theta^{\mathcal{R}'}$처럼 답하는 응답자에서 $\mathcal{A}$를 실행한 출력과 $(\omega, \theta)$마다 같다.
3. (질문이 없는 공격자) 질문을 $0$번 하고 크기가 $s$이며 출력의 길이가 $c$인 공격자 $\mathcal{A} = (\sigma_0; C_1)$에 대하여 $D(y) = C_1(\sigma_0 y)$로 정한 $D : \{0, 1\}^n \to \{0, 1\}^c$는 크기가 $s + 2$인 회로로 계산된다. 거꾸로 $D$를 계산하는 크기 $s$인 회로는 $\ell = 0$인 크기 $s$인 공격자를 준다. 출력의 길이가 $1$이면 $\mathcal{A}$를, 그리고 함수 $D$를 크기가 $s$인 **판별자**(distinguisher)라 한다.
4. (자주 쓰는 회로) $n, j, r \ge 1$이고 $x, y$는 길이 $n$인 입력, $e$는 입력 한 글자, $g \in \{0, 1\}^n$은 정해 둔 단어라 하자. 오른쪽 크기 이하의 회로가 있다.

   | 하는 일 | 크기 |
   |---|---|
   | 입력의 일부를 순서를 바꾸거나 되풀이해 내기 | $0$ |
   | 정해 둔 단어를 내기 | $2$ |
   | $x \oplus g$ | $n$ |
   | $x \oplus y$ | $4n$ |
   | $x = g$이면 $1$, 아니면 $0$ | $2n$ |
   | $x = y$이면 $1$, 아니면 $0$ | $5n$ |
   | $e = 1$이면 $x$, $e = 0$이면 $y$ | $3n + 1$ |
   | $j$글자의 논리곱, 또는 $j$글자의 논리합 | $j - 1$ |
   | 입력 $r$글자 가운데 $1$이 $h$개 이상인지를 $h = 1, \dots, r$에서 모두 내기 | $r(r - 1)$ |

5. (모든 함수와 모든 전략) (i) $k \ge 0$, $m \ge 1$이면 모든 함수 $\{0, 1\}^k \to \{0, 1\}^m$은 크기가 $m(5 \cdot 2^k - 4)$인 회로로 계산된다. (ii) $1 \le i \le q$에서 $f_i$가 $(y_0, \dots, y_{i-1})$을 길이 $a$인 단어로, $f$가 $(y_0, \dots, y_q)$를 길이 $c$인 단어로 보내는 함수이면, 어떤 응답자에서든 $x_i = f_i(y_0, \dots, y_{i-1})$을 차례로 묻고 $f(y_0, \dots, y_q)$를 내는 공격자가 있다. 거꾸로 모든 공격자의 질문과 출력은 이런 함수로 정해진다.
6. (질문 채우기) $q' \le q$이고 $\mathcal{A}$가 질문을 $q'$번 하는 공격자이면, 크기가 같고 질문을 꼭 $q$번 하며 질문을 $q$번 이상 받는 모든 $\mathcal{R}$와 $\omega$에서 처음 $q'$개의 질문과 출력이 $\mathcal{A}$와 같은 공격자가 있다. $q' \ge 1$이면 덧붙인 질문이 모두 첫 질문과 같게 할 수 있다.
7. (다른 답을 듣기 전까지) $\mathcal{R}$, $\mathcal{R}'$이 같은 $(\Omega, m)$ 위의 응답자이고 $\mathcal{A}$가 질문을 $q$번 한다고 하자. $\mathcal{R}$에서 실행할 때의 질문 $x_1, \dots, x_q$에 대하여 $R_0(\omega) \ne R_0'(\omega)$이거나, $R_i(\omega; x_1, \dots, x_i) \ne R_i'(\omega; x_1, \dots, x_i)$인 $i$가 있는 $\omega$ 전체의 집합을 $B$라 하자. $\omega \notin B$이면 $\mathcal{R}$와 $\mathcal{R}'$에서 대화 기록과 출력이 같다. 따라서 $\mathcal{A}$가 $\mathcal{R}$에서 $W$를 이룰 확률과 $\mathcal{R}'$에서 $W$를 이룰 확률의 차의 절댓값은 $P(B)$ 이하이다. $\mathcal{R}'$에서 실행할 때의 질문으로 정해도 $B$는 같은 집합이다.
8. (대화 기록의 확률) 길이가 맞는 단어의 열 $\tau = (y_0, x_1, y_1, \dots, x_q, y_q)$에 대하여
   $$
   \begin{aligned}
   &p_{\mathcal{R}}(\tau) = P(\{\omega : \\
   &\quad R_0(\omega) = y_0, \\
   &\quad R_i(\omega; x_1, \dots, x_i) = y_i \\
   &\quad (1 \le i \le q)\})
   \end{aligned}
   $$
   로 둔다. $\mathcal{A}$가 질문을 $q$번 하는 공격자이고 (5)의 (ii)의 함수 $f_i$로 질문이 정해진다고 하자. 모든 $i$에서 $x_i = f_i(y_0, \dots, y_{i-1})$이면 $P(\operatorname{tr}_{\mathcal{A}}^{\mathcal{R}} = \tau) = p_{\mathcal{R}}(\tau)$이고, 아니면 이 확률은 $0$이다. 따라서 모든 $\tau$에서 $p_{\mathcal{R}}(\tau) = p_{\mathcal{R}'}(\tau)$이면, 질문을 $q$번 이하로 하는 모든 공격자에 대하여 $\mathcal{A}^{\mathcal{R}}$와 $\mathcal{A}^{\mathcal{R}'}$은 같은 분포를 갖는다.
:::

:::english
Numbers are nonnegative integers. Circuits, their size, and $\{0, 1\}^n$ are as in the entry on Boolean circuits, and $xy$ denotes the concatenation of two words. In this course a discrete probability space with finite sample space is called a **finite probability space**, and its probability is written $P$. For $x, y \in \{0, 1\}^n$, the word of length $n$ whose $i$-th letter is $1$ if $x(i) \ne y(i)$ and $0$ otherwise is written $x \oplus y$.

**Responders.** Let $n, a, b \ge 1$ and $q$ be numbers. A **responder** $\mathcal{R}$ of format $(n, a, b)$ accepting up to $q$ queries consists of a finite probability space $(\Omega, m)$ and functions
$$
\begin{aligned}
R_0 &: \Omega \to \{0, 1\}^n, \\
R_i &: \Omega \times (\{0, 1\}^a)^i \to \{0, 1\}^b \\
&\qquad (1 \le i \le q).
\end{aligned}
$$
$R_0(\omega)$ is the **opening word**, and $R_i(\omega; x_1, \dots, x_i)$ is the $i$-th **answer** after the queries $x_1, \dots, x_i$. An answer may depend on earlier queries. If there is nothing to announce, take $n = 1$ and $R_0(\omega) = 0$. If there are several kinds of query, the first few letters of a query indicate its kind, and unused places are ignored.

**Adversaries.** Let $c \ge 1$ and $\ell$ also be numbers. An **adversary** of format $(n, a, b)$ making $q$ queries with output length $c$ is a tuple
$$
\mathcal{A} = (\sigma_0; C_1, \dots, C_{q+1})
$$
of a word $\sigma_0 \in \{0, 1\}^{\ell}$ and $q + 1$ circuits whose numbers of inputs and outputs are as follows.

| circuit | inputs | outputs |
|---|---|---|
| $C_1$ | $\ell + n$ | $\ell + a$ if $q \ge 1$, $c$ if $q = 0$ |
| $C_i$ ($2 \le i \le q$) | $\ell + b$ | $\ell + a$ |
| $C_{q+1}$ ($q \ge 1$) | $\ell + b$ | $c$ |

The word $\sigma_0$ is the **advice** and $\ell$ is the state length. The sum of the sizes of $C_1, \dots, C_{q+1}$ is the **size** of $\mathcal{A}$. Neither the advice nor the state length counts towards the size, and the number of queries is recorded separately.

**Execution.** To run $\mathcal{A}$ against a responder $\mathcal{R}$ of the same format accepting at least $q$ queries, at $\omega \in \Omega$, means to put $y_0 = R_0(\omega)$, to compute successively for $i = 1, \dots, q$
$$
\begin{aligned}
\sigma_i x_i &= C_i(\sigma_{i-1} y_{i-1}), \\
y_i &= R_i(\omega; x_1, \dots, x_i)
\end{aligned}
$$
(with $|\sigma_i| = \ell$, $|x_i| = a$), and to output $z = C_{q+1}(\sigma_q y_q)$. We write $z = \mathcal{A}^{\mathcal{R}}(\omega)$ and call it the **output**; $\mathcal{A}^{\mathcal{R}}$ is a function from $\Omega$ to $\{0, 1\}^c$. The sequence
$$
\operatorname{tr}_{\mathcal{A}}^{\mathcal{R}}(\omega) = (y_0, x_1, y_1, \dots, x_q, y_q)
$$
is the **transcript**. A set $W$ of triples consisting of an $\omega$, a transcript and an output is called a **winning condition**, and the probability that $(\omega, \operatorname{tr}_{\mathcal{A}}^{\mathcal{R}}(\omega), \mathcal{A}^{\mathcal{R}}(\omega)) \in W$ is the probability that $\mathcal{A}$ achieves $W$ against $\mathcal{R}$.

**Randomized adversaries.** If $(\Theta, \mu)$ is a finite probability space and for each $\theta \in \Theta$ an adversary $\mathcal{A}_\theta$ is given, all with the same format, number of queries and output length, then $(\mathcal{A}_\theta)_{\theta \in \Theta}$ is a **randomized adversary**. Its size is at most $s$ if every $\mathcal{A}_\theta$ has size at most $s$. It is run against $\mathcal{R}$ on $\Omega \times \Theta$, where $(\omega, \theta)$ has probability mass $m(\omega)\mu(\theta)$; at $(\omega, \theta)$ one runs $\mathcal{A}_\theta$ at $\omega$.

**Intermediaries.** Let $\mathcal{R}'$ be a responder of format $(n', a', b')$. An **intermediary** $\mathcal{S}$ querying $\mathcal{R}'$ consists of a word $\tau_0 \in \{0, 1\}^t$, numbers $k_0, \dots, k_{q+1}$, and circuits $S_{j,i}$ for $0 \le j \le q + 1$, $1 \le i \le k_j + 1$. It faces an adversary of format $(n, a, b)$ and goes through the stages $j = 0, 1, \dots, q + 1$ in order. In stage $j$ it receives a word $w_j$, queries $\mathcal{R}'$ exactly $k_j$ times, and delivers a word $v_j$.

| stage | received $w_j$ | delivered $v_j$ |
|---|---|---|
| $j = 0$ | the opening word of $\mathcal{R}'$ | an opening word $y_0$ |
| $1 \le j \le q$ | a query $x_j$ | an answer $y_j$ |
| $j = q + 1$ | an output $z$ | a modified output $z'$ |

$S_{j,1}$ reads the current state (of length $t$, initially $\tau_0$) and $w_j$; for $i \ge 2$, $S_{j,i}$ reads the state and the last answer of $\mathcal{R}'$. For $i \le k_j$, $S_{j,i}$ writes the next state and a query to $\mathcal{R}'$; $S_{j,k_j+1}$ writes the next state and $v_j$, except that the very last circuit writes only $z'$. The sum $T$ of the sizes of all $S_{j,i}$ is the size of $\mathcal{S}$, and $k = k_0 + \cdots + k_{q+1}$ is its number of queries.

If $\mathcal{R}'$ accepts at least $k$ queries, then taking $v_j$, which is determined by $\omega$ and $x_1, \dots, x_j$, as $R_j(\omega; x_1, \dots, x_j)$ for $0 \le j \le q$ defines a responder on the same sample space as $\mathcal{R}'$. It is written $\mathcal{S}^{\mathcal{R}'}$. The word $z'$ obtained by running an adversary $\mathcal{A}$ against $\mathcal{S}^{\mathcal{R}'}$ at $\omega$ and feeding its output into stage $q + 1$ is written $(\mathcal{A} \circ \mathcal{S})^{\mathcal{R}'}(\omega)$. If $k_{q+1} = 0$ and the last circuit outputs $z$ unchanged, we say that the output is not modified; then $z' = z$.

The following hold. Here $\mathcal{R}$, $\mathcal{R}'$ are responders whose formats fit the adversaries used with them and which accept sufficiently many queries.

1. (Fixing the coins) Let $(\mathcal{A}_\theta)_{\theta \in \Theta}$ be a randomized adversary and $W$, $W'$ winning conditions. Let $p(\theta)$ be the probability that $\mathcal{A}_\theta$ achieves $W$ against $\mathcal{R}$ and $p'(\theta)$ the probability that it achieves $W'$ against $\mathcal{R}'$, and let $\bar{p}$, $\bar{p}'$ be the probabilities that the randomized adversary achieves $W$ against $\mathcal{R}$ and $W'$ against $\mathcal{R}'$. Then $\bar{p} = \sum_{\theta \in \Theta} \mu(\theta)p(\theta)$, and for each of the following there is a $\theta$ satisfying it: (i) $p(\theta) \ge \bar{p}$; (ii) $p(\theta) - p'(\theta) \ge \bar{p} - \bar{p}'$; (iii) $|p(\theta) - p'(\theta)| \ge |\bar{p} - \bar{p}'|$.
2. (Composition) If $\mathcal{A}$ is an adversary of size $s$ making $q$ queries and $\mathcal{S}$ is an intermediary as above of size $T$ making $k$ queries, then there is an adversary $\mathcal{B}$ of size $s + T$ making $k$ queries such that, whatever $\mathcal{R}'$ is, for all $\omega$
   $$
   \mathcal{B}^{\mathcal{R}'}(\omega) = (\mathcal{A} \circ \mathcal{S})^{\mathcal{R}'}(\omega).
   $$
   If for each $\theta$ in a finite probability space $\Theta$ an intermediary $\mathcal{S}_\theta$ of size at most $T$ is given, with the same $k_0, \dots, k_{q+1}$, then the adversaries $\mathcal{B}_\theta$ obtained in this way form a randomized adversary of size at most $s + T$. If the output is not modified, the output of this randomized adversary against $\mathcal{R}'$ agrees at every $(\omega, \theta)$ with the output of $\mathcal{A}$ against the responder on the sample space $\Omega \times \Theta$ which at $(\omega, \theta)$ answers like $\mathcal{S}_\theta^{\mathcal{R}'}$.
3. (Adversaries without queries) For an adversary $\mathcal{A} = (\sigma_0; C_1)$ making $0$ queries, of size $s$ and output length $c$, the function $D : \{0, 1\}^n \to \{0, 1\}^c$ given by $D(y) = C_1(\sigma_0 y)$ is computed by a circuit of size $s + 2$. Conversely, a circuit of size $s$ computing $D$ gives an adversary of size $s$ with $\ell = 0$. If the output length is $1$, we call $\mathcal{A}$, and also the function $D$, a **distinguisher** of size $s$.
4. (Frequently used circuits) Let $n, j, r \ge 1$, let $x, y$ be inputs of length $n$, $e$ a single input letter, and $g \in \{0, 1\}^n$ a fixed word. There are circuits of size at most the number on the right.

   | task | size |
   |---|---|
   | output some of the inputs, reordered or repeated | $0$ |
   | output a fixed word | $2$ |
   | $x \oplus g$ | $n$ |
   | $x \oplus y$ | $4n$ |
   | $1$ if $x = g$, otherwise $0$ | $2n$ |
   | $1$ if $x = y$, otherwise $0$ | $5n$ |
   | $x$ if $e = 1$, $y$ if $e = 0$ | $3n + 1$ |
   | conjunction of $j$ letters, or disjunction of $j$ letters | $j - 1$ |
   | for all $h = 1, \dots, r$, whether at least $h$ of $r$ input letters are $1$ | $r(r - 1)$ |

5. (All functions and all strategies) (i) For $k \ge 0$, $m \ge 1$, every function $\{0, 1\}^k \to \{0, 1\}^m$ is computed by a circuit of size $m(5 \cdot 2^k - 4)$. (ii) If for $1 \le i \le q$ the function $f_i$ sends $(y_0, \dots, y_{i-1})$ to a word of length $a$, and $f$ sends $(y_0, \dots, y_q)$ to a word of length $c$, then there is an adversary which against every responder asks $x_i = f_i(y_0, \dots, y_{i-1})$ in turn and outputs $f(y_0, \dots, y_q)$. Conversely, the queries and the output of every adversary are determined by such functions.
6. (Padding with queries) If $q' \le q$ and $\mathcal{A}$ is an adversary making $q'$ queries, there is an adversary of the same size making exactly $q$ queries whose first $q'$ queries and output agree with those of $\mathcal{A}$ for every $\mathcal{R}$ accepting at least $q$ queries and every $\omega$. If $q' \ge 1$, all the added queries can be made equal to the first query.
7. (Identical until different answers) Let $\mathcal{R}$, $\mathcal{R}'$ be responders on the same $(\Omega, m)$ and let $\mathcal{A}$ make $q$ queries. With $x_1, \dots, x_q$ the queries when running against $\mathcal{R}$, let $B$ be the set of all $\omega$ for which $R_0(\omega) \ne R_0'(\omega)$ or $R_i(\omega; x_1, \dots, x_i) \ne R_i'(\omega; x_1, \dots, x_i)$ for some $i$. If $\omega \notin B$, the transcripts and outputs against $\mathcal{R}$ and $\mathcal{R}'$ are the same. Hence the probabilities that $\mathcal{A}$ achieves $W$ against $\mathcal{R}$ and against $\mathcal{R}'$ differ in absolute value by at most $P(B)$. Using the queries made when running against $\mathcal{R}'$ gives the same set $B$.
8. (Probability of a transcript) For a sequence of words $\tau = (y_0, x_1, y_1, \dots, x_q, y_q)$ of the appropriate lengths put
   $$
   \begin{aligned}
   &p_{\mathcal{R}}(\tau) = P(\{\omega : \\
   &\quad R_0(\omega) = y_0, \\
   &\quad R_i(\omega; x_1, \dots, x_i) = y_i \\
   &\quad (1 \le i \le q)\}).
   \end{aligned}
   $$
   Let $\mathcal{A}$ be an adversary making $q$ queries, determined by functions $f_i$ as in (5)(ii). If $x_i = f_i(y_0, \dots, y_{i-1})$ for all $i$, then $P(\operatorname{tr}_{\mathcal{A}}^{\mathcal{R}} = \tau) = p_{\mathcal{R}}(\tau)$; otherwise this probability is $0$. Hence, if $p_{\mathcal{R}}(\tau) = p_{\mathcal{R}'}(\tau)$ for all $\tau$, then $\mathcal{A}^{\mathcal{R}}$ and $\mathcal{A}^{\mathcal{R}'}$ have the same distribution for every adversary making at most $q$ queries.
:::

## 직관

창구에 앉은 직원과 손님을 떠올려 봅시다. 직원은 서랍 속에 손님이 모르는 것을 지니고 있고, 정해진 규칙대로만 대답합니다. 이쪽이 응답자이고, 서랍 속의 것이 $\omega$입니다. 손님은 먼저 창구에 붙은 안내문을 읽고, 질문을 $q$번 한 뒤, 알아낸 것을 종이에 적어 냅니다. 이쪽이 공격자입니다. 안내문이 여는 단어이고 종이에 적은 것이 출력입니다.

암호가 안전하다는 말은 "이런 손님 가운데 누구도 많이 알아내지 못한다"는 꼴입니다. 그래서 손님의 힘에 눈금이 필요합니다. 여기서는 둘을 잽니다. 하나는 머릿속에서 하는 계산의 양, 곧 게이트의 개수이고, 다른 하나는 질문의 횟수입니다. 둘 가운데 어느 것도 다른 것을 대신하지 못하므로 따로 적습니다.

세지 않는 것도 둘 있습니다. 손님이 들고 오는 쪽지, 곧 조언은 아무리 길어도 공짜이고, 들은 것을 기억해 두는 일도 공짜입니다. 회로에서는 입력의 번호를 그대로 출력의 번호로 쓸 수 있으므로 기억을 다음 회로로 넘기는 데 게이트가 들지 않습니다. 공격자에게 후한 약속이지만, 후한 공격자까지 막는다고 말하는 정의가 더 강합니다.

조언이 공짜이면 동전도 필요 없습니다. 동전을 던지는 손님은 동전의 결과마다 한 명씩, 여러 손님을 섞어 놓은 것과 같습니다. 여럿의 평균이 $\bar{p}$이면 그 가운데 적어도 한 명은 $\bar{p}$ 이상을 해냅니다. 그 한 명의 동전을 쪽지에 적어 두면 됩니다. 이것이 (1)입니다.

(2)는 이 강의의 거의 모든 증명이 지나가는 길입니다. "이 암호를 깨는 사람이 있으면 저 어려운 문제를 푸는 사람도 있다"를 보일 때, 사이에 중계자를 앉힙니다. 중계자는 어려운 문제를 내는 응답자에게 묻고, 그 답을 다듬어 암호를 쓰는 응답자인 척합니다. 공격자와 중계자를 한 사람으로 묶으면 크기는 그냥 더해집니다.

(7)과 (8)은 두 응답자를 견주는 도구입니다. (7)은 같은 $\omega$에서 두 직원의 대답이 갈리기 전까지는 손님이 똑같이 행동한다는 것입니다. (8)은 대화 전체의 확률을 응답자만의 몫으로 적습니다. 손님이 하는 일은 어느 대화를 할지 정하는 것뿐이고, 그 대화에서 답이 그렇게 나올 확률은 손님과 관계가 없습니다.

## 성질의 증명

:::proof
[[boolean-circuit|불 회로]]의 번호를 "BC"를 붙여 인용한다. 게이트가 없고 출력의 번호가 모두 입력의 번호인 회로를 **배선**이라 하자. 배선은 입력이 하나 이상이면 있고, 입력의 일부를 순서를 바꾸거나 되풀이해 낸다. 배선을 앞이나 뒤에 BC (3)의 (ii)로 이어도 크기는 변하지 않는다. 회로 $C$와 배선을 BC (3)의 (iv)와 (iii)으로 나란히 두면, $C$가 읽지 않는 글자를 그대로 함께 내는 크기가 같은 회로가 된다. 이것을 "나머지를 넘긴다"고 말한다.

**(1)** $\Omega \times \Theta$는 유한집합이고 $\sum_{(\omega, \theta)} m(\omega)\mu(\theta) = \bigl(\sum_\omega m(\omega)\bigr)\bigl(\sum_\theta \mu(\theta)\bigr) = 1$이므로 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 유한 확률공간이다. $\theta$마다 판정을 이루는 $\omega$를 먼저 더하면 $\bar{p} = \sum_\theta \mu(\theta)p(\theta)$이고, 같은 까닭으로 $\bar{p}' = \sum_\theta \mu(\theta)p'(\theta)$이다.

일반으로 $h : \Theta \to \mathbb{R}$이고 $\bar{h} = \sum_\theta \mu(\theta)h(\theta)$이면 $h(\theta) \ge \bar{h}$인 $\theta$가 있다. 모든 $\theta$에서 $h(\theta) < \bar{h}$라면, $\mu(\theta) > 0$인 $\theta$가 있으므로 $\sum_\theta \mu(\theta)(\bar{h} - h(\theta)) > 0$이 되는데, 왼쪽은 $\bar{h} - \bar{h} = 0$이어서 모순이다. $h = p$로 두면 (i), $h = p - p'$으로 두면 (ii)이다. $\bar{p} - \bar{p}' \ge 0$이면 (ii)의 $\theta$가 (iii)을 만족하고, $\bar{p} - \bar{p}' < 0$이면 $h = p' - p$로 얻은 $\theta$가 만족한다.

**(2)** 실행되는 순서대로 회로를 늘어놓으면
$$
\begin{aligned}
&S_{0,1}, \dots, S_{0,k_0+1},\ C_1, \\
&S_{1,1}, \dots, S_{1,k_1+1},\ C_2,\ \dots, \\
&S_{q,1}, \dots, S_{q,k_q+1},\ C_{q+1}, \\
&S_{q+1,1}, \dots, S_{q+1,k_{q+1}+1}
\end{aligned}
$$
이다. 실행의 어느 순간에나 남아 있는 것은 중계자의 상태 $\tau$, 공격자의 상태 $\sigma$, 바로 앞에서 나온 단어 $w$ 셋이다. $S_{j,i}$는 $\tau w$를 읽어 $\tau$와 $w$를 바꾸고, $C_i$는 $\sigma w$를 읽어 $\sigma$와 $w$를 바꾼다. 각 회로를 나머지를 넘기는 회로로 바꾸면 모두 $\tau\sigma w$를 읽고 새 $\tau\sigma w$를 내는 회로가 되며 크기는 그대로이다. $C_{q+1}$ 뒤에는 $\sigma$가 없어도 되므로 넘기지 않는다. 맨 끝의 회로는 $z'$만 낸다.

$\mathcal{R}'$에게 할 질문을 내는 회로는 $i \le k_j$인 $S_{j,i}$이고 모두 $k$개이다. 위의 열을 이 회로들 바로 뒤에서 끊으면 $k + 1$개의 토막이 된다. 토막마다 BC (3)의 (ii)로 합성한 회로를 차례로 $B_1, \dots, B_{k+1}$이라 하고, $\mathcal{B} = (\tau_0\sigma_0; B_1, \dots, B_{k+1})$로 둔다. 첫 토막은 $\mathcal{R}'$의 여는 단어를, 다른 토막은 $\mathcal{R}'$의 답을 읽고, 마지막이 아닌 토막은 상태 $\tau\sigma$와 질문을, 마지막 토막은 $z'$을 낸다. 따라서 $\mathcal{B}$는 질문을 $k$번 하는 공격자이고, 합성할 때 크기가 더해지므로 크기는 $s + T$이다. 회로를 하나씩 지날 때마다 $\tau\sigma w$가 두 실행에서 같다는 것이 지나온 회로의 수에 대한 [[mathematical-induction|수학적 귀납법]]으로 나오므로 출력도 같다. $\theta$마다 $k_0, \dots, k_{q+1}$이 같으면 $\mathcal{B}_\theta$의 질문의 횟수와 꼴, 출력의 길이도 $\theta$와 관계없이 같다. 마지막 문장은 $\theta$마다 방금 보인 등식을 쓴 것이다.

**(3)** $C_1$의 처음 $\ell$개의 입력에 상수를 넣은 것이므로 BC (3)의 (iv)에 의해 크기가 $s + 2$인 회로가 $D$를 계산한다($\ell = 0$이면 BC (2)로 크기를 늘린다). 거꾸로는 $\ell = 0$이고 $\sigma_0$이 빈 단어인 $(\sigma_0; C)$이다.

**(4)** 첫째 줄은 배선이다. 둘째 줄은 상수 게이트 $0$, $1$을 하나씩 두고 출력의 번호로 이 둘을 되풀이해 쓴다. $x \oplus g$의 $i$번째 글자는 $g(i) = 0$이면 $x(i)$, $g(i) = 1$이면 $\neg x(i)$이므로 NOT 게이트가 $n$개 이하 든다. $x(i) \oplus y(i)$는
$$
(x(i) \vee y(i)) \wedge \neg (x(i) \wedge y(i))
$$
이므로 글자마다 게이트가 $4$개이다. $j$글자의 논리곱과 논리합은 한 글자씩 더하며 $j - 1$개로 만든다. $x = g$인 것은 $x \oplus g$를 뒤집은 글자들이 모두 $1$이라는 것인데, 그 글자는 $x(i)$이거나 $\neg x(i)$이므로 NOT 게이트 $n$개 이하와 AND 게이트 $n - 1$개로 된다. $x = y$인 것은 $x \oplus y$의 논리합이 $0$이라는 것이므로 $4n + (n - 1) + 1 = 5n$개이다. $e$에 따라 고르는 것은 $\neg e$를 한 번 만들고 글자마다
$$
(e \wedge x(i)) \vee (\neg e \wedge y(i))
$$
를 만들면 $3n + 1$개이다.

마지막 줄에서 처음 $u$글자 가운데 $1$이 $h$개 이상이면 $1$, 아니면 $0$인 값을 $H_{u,h}$라 하자($1 \le h \le u \le r$). $H_{1,1}$은 첫 글자이다. $u \ge 2$이고 $u$번째 글자가 $\xi$이면
$$
\begin{aligned}
H_{u,1} &= H_{u-1,1} \vee \xi, \\
H_{u,h} &= H_{u-1,h} \vee (\xi \wedge H_{u-1,h-1}) \\
&\qquad (2 \le h \le u - 1), \\
H_{u,u} &= \xi \wedge H_{u-1,u-1}
\end{aligned}
$$
이다. $u$ 하나에 게이트가 $1 + 2(u - 2) + 1 = 2(u - 1)$개 들고, $u = 2, \dots, r$에서 더하면 $r(r - 1)$이다.

**(5)** (i)은 BC (4)이다. (ii) 상태에 지금까지 들은 $y_0, y_1, \dots$를 모두 적어 둔다. 상태의 길이를 $n + qb$로 정하고 아직 듣지 않은 자리는 아무 글자로나 채운다. $C_i$는 상태와 $y_{i-1}$에서 (i)에 의해 있는 회로로 $f_i$의 값을 만들고 나머지를 넘기며, $C_{q+1}$은 $f$의 값을 만든다. 거꾸로 $\mathcal{A}$에서 $\sigma_0$과 회로는 정해져 있으므로, $\sigma_i$와 $x_i$는 $i$에 대한 귀납법에 의해 $y_0, \dots, y_{i-1}$만으로 정해지고 출력은 $y_0, \dots, y_q$만으로 정해진다.

**(6)** $q' < q$라 하자. 상태를 늘려 $\mathcal{A}$의 상태, $y_{q'}$, 첫 질문 $x_1$을 적을 자리를 둔다. 아직 값이 없는 자리는 입력의 첫 글자를 되풀이해 채운다. $n, b \ge 1$이므로 입력은 늘 있다. $i \le q'$에서는 $C_i$에 나머지를 넘기는 배선을 붙인다. $i = q' + 1, \dots, q$에서는 배선만으로, 처음에 $y_{q'}$과 $\mathcal{A}$의 상태를 간직하고, $q' \ge 1$이면 $x_1$을, $q' = 0$이면 입력의 첫 글자를 $a$번 되풀이한 단어를 묻는다. 마지막 회로는 간직한 $\mathcal{A}$의 상태와 $y_{q'}$에 $C_{q'+1}$을 쓴 것이다. 새로 든 게이트가 없고, $\mathcal{A}$의 회로는 저마다 한 번씩 쓰였다. 응답자는 앞의 답을 뒤의 질문과 관계없이 정하므로 $y_1, \dots, y_{q'}$은 그대로이다.

**(7)** $\omega \notin B$라 하고 $\mathcal{R}$, $\mathcal{R}'$에서 실행할 때의 질문과 답을 $x_i, y_i$와 $x_i', y_i'$이라 하자. $y_0 = y_0'$이다. $y_0, \dots, y_{i-1}$이 $y_0', \dots, y_{i-1}'$과 같으면 (5)의 (ii)의 마지막 문장에 의해 $x_1, \dots, x_i$도 $x_1', \dots, x_i'$과 같고,
$$
\begin{aligned}
y_i &= R_i(\omega; x_1, \dots, x_i) \\
&= R_i'(\omega; x_1, \dots, x_i) = y_i'
\end{aligned}
$$
이다. 귀납법에 의해 대화 기록이 같고 출력도 같다. $\mathcal{R}$에서 $W$를 이루는 $\omega$의 집합을 $E$, $\mathcal{R}'$에서 이루는 $\omega$의 집합을 $E'$이라 하면 $E - E'$과 $E' - E$는 $B$에 들어 있다. [[properties-of-probability|확률의 기본 성질]]의 (4)와 (1)에 의해 $P(E) - P(E') \le P(E - E') \le P(B)$이고, 두 집합을 바꾸어도 같다.

$\mathcal{R}'$에서의 질문으로 정한 집합을 $B'$이라 하자. $\omega \notin B$이면 두 실행의 질문이 같으므로 $\omega \notin B'$이다. $\mathcal{R}$와 $\mathcal{R}'$의 역할을 바꾸면 $\omega \notin B'$일 때 $\omega \notin B$이다. 따라서 $B = B'$이다.

**(8)** 모든 $i$에서 $x_i = f_i(y_0, \dots, y_{i-1})$이라 하자. $\omega$에서의 대화 기록이 $\tau$이면 $\omega$는 $p_{\mathcal{R}}(\tau)$의 사건에 속한다. 거꾸로 $\omega$가 그 사건에 속하면, 여는 단어가 $y_0$이고 앞의 답이 $y_0, \dots, y_{i-1}$일 때 $i$번째 질문은 $x_i$, 그 답은 $y_i$이므로 $i$에 대한 귀납법에 의해 대화 기록은 $\tau$이다. 두 사건이 같으므로 확률도 같다. $x_i \ne f_i(y_0, \dots, y_{i-1})$인 $i$가 있으면 대화 기록이 $\tau$인 $\omega$는 없다.

마지막 문장을 보이자. 질문을 $q$번 하는 공격자의 출력은 대화 기록의 함수이고, 대화 기록이 $\tau$일 확률은 두 응답자에서 같다. 대화 기록은 유한 개이므로 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (6)에 의해 출력의 분포가 같다. 질문을 $q$번보다 적게 하는 공격자는 출력이 같은 (6)의 공격자로 바꾼다.
:::

## 예시와 반례

:::example[열쇠를 더해 답하는 응답자]
$\Omega = \{0, 1\}^2$ 위의 균등 확률공간에서 $K$를 뽑고, 질문 $x \in \{0, 1\}^2$에 $x \oplus K$라고 답하는 응답자를 생각합시다. 여는 단어는 $0$이고 꼴은 $(1, 2, 2)$입니다.

공격자는 조언 $\sigma_0 = 00$을 들고 와서 그것을 그대로 묻습니다. 답은 $00 \oplus K = K$이므로 들은 대로 내면 됩니다. $C_1$의 입력은 상태 두 글자와 여는 단어 한 글자이고, 출력의 번호는 $1, 2, 1, 2$입니다. $C_2$의 입력은 상태와 답을 합해 네 글자이고, 출력의 번호는 $3, 4$입니다. 두 회로에 게이트가 하나도 없으므로 크기는 $0$입니다. $K = 10$일 때의 대화 기록은 $(0, 00, 10)$입니다. 질문 한 번이면 계산 없이도 열쇠를 다 알 수 있습니다.
:::

:::example[맞는지만 알려 주는 응답자]
이번에는 $\{0, 1\}^n$에서 균등하게 뽑은 $K$에 대하여, 질문 $x$가 $K$와 같으면 $1$, 다르면 $0$이라고 답한다고 합시다. 질문을 $q$번 하는 공격자가 $K$를 낼 확률은 크기가 얼마든 $(q + 1)/2^n$ 이하입니다.

답이 모두 $0$일 때의 질문은 (5)의 (ii)에 의해 정해진 단어 $x_1, \dots, x_q$이고 그때의 출력도 정해진 단어 $z$입니다. $K$가 $x_1, \dots, x_q$ 가운데 없으면 답은 실제로 모두 $0$이고 출력은 $z$입니다. 따라서 $K$를 맞히려면 $K$가 $x_1, \dots, x_q, z$ 가운데 있어야 합니다. 이 단어는 $q + 1$개 이하이고 $K$는 [[uniform-distribution|균등 분포]]를 따릅니다. (1)에 의해 무작위 공격자도 이보다 잘할 수 없습니다.
:::

:::example[답을 고쳐 주는 중계자]
꼴이 $(1, a, a)$인 응답자 $\mathcal{R}'$이 질문 $x$에 $y$라고 답할 때마다, 공격자에게는 $y \oplus x$라고 전하는 중계자를 만들어 봅시다. 구간 $0$과 $q + 1$에서는 받은 것을 그대로 냅니다. 구간 $j$($1 \le j \le q$)에서 $S_{j,1}$은 질문 $x$를 상태에 적으면서 그대로 $\mathcal{R}'$에게 묻고, $S_{j,2}$는 상태와 답에서 $y \oplus x$를 만듭니다. $S_{j,2}$에만 게이트가 있고 (4)에 의해 $4a$개 이하입니다. 중계자의 크기는 $4aq$ 이하, 질문의 횟수는 $q$입니다. (2)에 의해, 고친 답을 듣는 공격자의 크기가 $s$이면 $\mathcal{R}'$에게 직접 묻는 크기 $s + 4aq$ 이하의 공격자가 같은 출력을 냅니다.
:::

:::counterexample[질문 하나씩만 보면 같아 보이는 두 응답자]
$\mathcal{R}$는 균등하게 뽑은 한 글자 $U$를 모든 질문에 답으로 내고, $\mathcal{R}'$은 서로 독립인 균등한 글자 $U_1, U_2$를 차례로 냅니다. 두 응답자 모두 첫 답이 $0$일 확률도, 둘째 답이 $0$일 확률도 $1/2$입니다. 그러나 두 답이 $0$, $1$일 확률은 $\mathcal{R}$에서 $0$, $\mathcal{R}'$에서 $1/4$입니다. 두 번 묻고 두 답이 다른지를 내는 공격자의 출력이 $1$일 확률은 각각 $0$과 $1/2$입니다. (8)의 $p_{\mathcal{R}}(\tau)$는 답 하나가 아니라 대화 전체의 확률이어야 합니다.
:::

:::counterexample[정해진 문제의 답은 조언에 들어간다]
단사가 아닌 함수 $f : \{0, 1\}^{20} \to \{0, 1\}^{10}$ 하나를 정해 두고 "$f(x) = f(x')$인 서로 다른 $x$, $x'$을 찾아라"라는 문제를 냅시다. 답이 있으므로, 그 답 $xx'$을 조언으로 들고 와 그대로 내는 공격자가 있습니다. 크기는 $0$이고 성공할 확률은 $1$입니다. 이 정의로 어려움을 말하려면 문제에 공격자가 오기 전에는 정해지지 않은 것, 곧 $\omega$에 달린 자료가 있어야 합니다. 여는 단어가 그 자료를 알리는 자리입니다.
:::

## 확인 질문

:::check[크기가 $s$ 이하인 무작위 공격자가 확률 $0.3$으로 비밀을 맞힙니다. 동전을 쓰지 않는 공격자에 대해 무엇을 말할 수 있나요?]
질문의 횟수가 같고 크기가 $s$ 이하이며 확률 $0.3$ 이상으로 비밀을 맞히는 공격자가 있습니다. (1)의 (i)에서 $\bar{p} = 0.3$으로 둔 것입니다. 그 공격자는 $\mathcal{A}_\theta$ 가운데 하나입니다. (1)은 그런 $\theta$가 있다는 것만 말하고 찾는 방법은 말하지 않습니다.
:::

:::check[길이가 $n$인 답 두 개를 듣고 둘이 같은지를 내려면 게이트가 몇 개면 충분한가요? 첫 답을 기억하는 데에는 몇 개가 드나요?]
견주는 데 $5n$개면 충분합니다. 기억하는 데에는 게이트가 들지 않습니다. $C_2$가 첫 답의 자리를 가리키는 번호를 상태의 출력 번호로 쓰면 됩니다.
:::
