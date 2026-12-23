---
title: 무작위 부호책의 오류 어림
title_en: Random Coding Bound
aliases: [무작위 부호책, 무작위 부호화, 부호책, 문턱 복호, random coding, random codebook, codebook, threshold decoding]
kind: theorem
proof: full
field: information-theory
msc: ["94A24", "94A40"]
level: undergrad
summary: 메시지마다 부호어를 입력 분포에 따라 독립으로 고르고, 채널의 값이 문턱을 넘는 부호어가 하나뿐일 때 그것으로 되찾는다. 이때 부호책에 걸친 오류 확률의 평균이 문턱을 넘지 못할 확률과 (M − 1)exp(−t)의 합 이하임을 증명하고, 그 어림을 만족하는 채널 부호가 있다는 것을 얻는다. 채널을 n번 쓰는 꼴과 로그로 적은 꼴을 함께 진술한다.
requires: [set, function, cartesian-product, finite-set, number-of-elements-is-unique, number-of-functions, mathematical-induction, real-number-arithmetic, order-properties-of-reals, finite-product-of-reals, sum-over-a-finite-set, finite-sum-of-reals, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, discrete-probability-space, product-probability-space, random-variable-and-its-distribution, joint-distribution, independent-random-variables, expectation, expectation-from-distribution, discrete-memoryless-channel, channel-code-and-error-probability, maximum-likelihood-decoding, mutual-information-of-a-channel]
sources:
  - ref: infotheo-rocq-formalization
    loc: "information_theory/channel_coding_direct.v:48–114, 131–224, 323–432, 476–671, 673–801; information_theory/joint_typ_seq.v:221–251"
    checked: original
    note: "출처의 증명과 얼개가 같다. 부호책에 부호어마다의 확률의 곱을 가중치로 주고(48–68줄), 조건을 만족하는 메시지가 정확히 하나일 때만 그것으로 되찾으며(75–78줄), 평균이 작으면 그런 부호책이 있다는 것(99–114줄)으로 끝낸다. 다른 점은 셋이다. 첫째, 출처의 조건은 부호어와 받은 열의 쌍이 결합 전형 집합에 드는 것이고, 이 항목의 조건은 채널의 값이 출력 분포의 exp(t)배보다 크다는 것이다. 둘째, 출처는 n번 쓰는 채널에서 정한 전송률과 충분히 큰 n 에 대해 평균이 주어진 양수보다 작다고 진술하고(673–679줄), 이 항목은 아무 유한 채널과 아무 실수 t, 아무 자연수 M 에서 부등식을 적는다. 셋째, 출처는 모든 메시지의 오류 확률의 평균이 같다는 것(131–224줄)을 보인 뒤 한 메시지만 계산한다. 이 항목의 복호는 조건을 만족하는 메시지가 하나가 아닐 때 1 을 내므로 메시지마다 값이 다를 수 있고, 그래서 메시지마다 따로 어림한다. (1)의 두 항은 출처의 first_summand(323–432줄)와 second_summand(476–629줄)에 해당한다. 복호가 틀리는 자리를 보낸 부호어가 조건을 만족하지 않는 경우와 다른 부호어가 조건을 만족하는 경우의 합집합으로 적는 것(preimC_Cal_E, 633–671줄)은 직관에서 틀리는 길을 둘로 나누는 것과 같다. 독립인 쌍이 조건을 만족할 확률의 어림은 출처에서 non_typical_sequences(joint_typ_seq.v:224줄)이고 그 값이 2 의 −n(I − 3ε) 제곱 이하라고 진술하며, 이 항목에서는 exp(−t) 이하라는 것이 그 자리에 온다. (3)과 (4)는 문턱 조건을 n번 쓰는 채널로 옮기고 로그로 고쳐 적은 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
채널, 입력 분포, 결합분포, 출력 분포 $pW$, $n$번 쓰는 채널 $W^n$과 $p^n$, $A^n$은 [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 것이고, 채널 부호와 오류 확률 $\operatorname{err}_m$, $\operatorname{Err}$는 [[channel-code-and-error-probability|채널 부호와 오류 확률]]의 것이다. 지수함수 $\exp$와 자연로그 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm]]의 것이다. 아래에서 $A$, $B$는 공집합이 아닌 유한집합, $W$는 $A$에서 $B$로의 채널, $p$는 입력 분포, $q = pW$, $r$는 $p$와 채널 $W$의 결합분포이고, $t$는 실수, $M$은 자연수이다.

**문턱 집합.** 집합
$$
\begin{aligned}
&S_t = \{(a, b) \in A \times B : \\
&\qquad\quad W(a, b) > \exp(t)\,q(b)\}
\end{aligned}
$$
를 **문턱 집합**이라 하고, 결합분포에서 이 집합에 들지 않을 확률을
$$
\beta_t = \sum_{\substack{(a, b) \in A \times B \\ (a, b) \notin S_t}} r(a, b)
$$
로 쓴다.

**부호책과 문턱 복호.** 메시지마다 부호어를 정하는 함수 $c : \{1, \dots, M\} \to A$, 곧 $A^M$의 원소를 이 항목에서 **부호책**(codebook)이라 부른다. 부호책 $c$에 대하여 복호 $g_c : B \to \{1, \dots, M\}$을 다음과 같이 정한다. $y \in B$에 대하여 $(c(m), y) \in S_t$인 메시지 $m$이 정확히 하나이면 $g_c(y)$는 그 $m$이고, 그렇지 않으면 $g_c(y) = 1$이다. $g_c$를 $c$의 **문턱 복호**라 한다. 부호책 $c$의 확률은 곱 확률공간 $(A^M, p^M)$의 것, 곧 $p^M(c) = p(c(1)) \cdots p(c(M))$으로 준다.

다음이 성립한다.

1. (부호책에 걸친 평균) 모든 메시지 $m$에서
   $$
   \begin{aligned}
   &\sum_{c \in A^M} p^M(c)\,\operatorname{err}_m(c, g_c) \\
   &\quad \le \beta_t + (M - 1)\exp(-t)
   \end{aligned}
   $$
   이다. 따라서
   $$
   \begin{aligned}
   &\sum_{c \in A^M} p^M(c)\,\operatorname{Err}(c, g_c) \\
   &\quad \le \beta_t + (M - 1)\exp(-t)
   \end{aligned}
   $$
   이다.
2. (좋은 부호책이 있다) 모든 메시지 $m$에서 $p(f(m)) > 0$이고
   $$
   \begin{aligned}
   &\operatorname{Err}(f, g) \\
   &\quad \le \beta_t + (M - 1)\exp(-t)
   \end{aligned}
   $$
   인 채널 $W$의 메시지가 $M$개인 채널 부호 $(f, g)$가 있다. $g$로는 $f$의 문턱 복호를 잡을 수 있고, $f$의 [[maximum-likelihood-decoding|최대 우도 복호]]를 잡아도 된다.
3. ($n$번 쓰는 채널) $n$이 자연수이고 $R$이 곱 확률공간 $((A \times B)^n, r^n)$의 확률이라 하자. $z \in (A \times B)^n$의 $k$에서의 값을 $(a_k, b_k)$로 쓰고, $E_t$를
   $$
   \begin{aligned}
   &W(a_1, b_1) \cdots W(a_n, b_n) \\
   &\quad \le \exp(t)\,q(b_1) \cdots q(b_n)
   \end{aligned}
   $$
   인 $z$ 전체의 집합이라 하자. 그러면 모든 메시지 $m$과 $i \in \{1, \dots, n\}$에서 $p(f(m)_i) > 0$이고
   $$
   \begin{aligned}
   &\operatorname{Err}(f, g) \\
   &\quad \le R(E_t) + (M - 1)\exp(-t)
   \end{aligned}
   $$
   인, 채널 $W$를 $n$번 쓰는 메시지가 $M$개인 채널 부호 $(f, g)$가 있다.
4. (로그로 적은 꼴) $\iota_{p,W} : A \times B \to \mathbb{R}$를 [[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 함수라 하자. 곧 $r(a, b) > 0$이면 값이 $\ln \dfrac{W(a, b)}{q(b)}$이고 $r(a, b) = 0$이면 $0$이다. (3)의 확률공간 위에서 $L_k(z) = \iota_{p,W}(z_k)$ ($1 \le k \le n$)로 두자. 확률변수 $L_1, \dots, L_n$은 서로 독립이고, 모두 $(A \times B, r)$ 위의 확률변수 $\iota_{p,W}$과 같은 분포를 가지며
   $$
   R(E_t) = R\Bigl(\sum_{k=1}^{n} L_k \le t\Bigr)
   $$
   이다. 따라서 (3)의 $(f, g)$에서
   $$
   \begin{aligned}
   \operatorname{Err}(f, g) &\le R\Bigl(\sum_{k=1}^{n} L_k \le t\Bigr) \\
   &\quad + (M - 1)\exp(-t)
   \end{aligned}
   $$
   이다.
:::

:::english
Channels, input distributions, joint distributions, the output distribution $pW$, the channel $W^n$ of $n$ uses, $p^n$ and $A^n$ are as in the entry on finite channels and $n$ uses of a channel, and channel codes and the error probabilities $\operatorname{err}_m$, $\operatorname{Err}$ are as in the entry on channel codes and error probability. The exponential function $\exp$ and the natural logarithm $\ln$ are as in the entries on the exponential function and the natural logarithm. Below, $A$ and $B$ are nonempty finite sets, $W$ is a channel from $A$ to $B$, $p$ is an input distribution, $q = pW$, $r$ is the joint distribution of $p$ and the channel $W$, $t$ is a real number, and $M$ is a natural number.

**Threshold set.** The set
$$
\begin{aligned}
&S_t = \{(a, b) \in A \times B : \\
&\qquad\quad W(a, b) > \exp(t)\,q(b)\}
\end{aligned}
$$
is called the **threshold set**, and the probability, under the joint distribution, of not belonging to it is written
$$
\beta_t = \sum_{\substack{(a, b) \in A \times B \\ (a, b) \notin S_t}} r(a, b).
$$

**Codebooks and threshold decoding.** A function $c : \{1, \dots, M\} \to A$ assigning a codeword to each message, that is, an element of $A^M$, is called a **codebook** in this entry. For a codebook $c$ we define a decoder $g_c : B \to \{1, \dots, M\}$ as follows. For $y \in B$, if there is exactly one message $m$ with $(c(m), y) \in S_t$, then $g_c(y)$ is that $m$; otherwise $g_c(y) = 1$. We call $g_c$ the **threshold decoder** of $c$. The probability of a codebook $c$ is that of the product probability space $(A^M, p^M)$, that is, $p^M(c) = p(c(1)) \cdots p(c(M))$.

The following hold.

1. (Average over codebooks) For every message $m$,
   $$
   \begin{aligned}
   &\sum_{c \in A^M} p^M(c)\,\operatorname{err}_m(c, g_c) \\
   &\quad \le \beta_t + (M - 1)\exp(-t).
   \end{aligned}
   $$
   Hence
   $$
   \begin{aligned}
   &\sum_{c \in A^M} p^M(c)\,\operatorname{Err}(c, g_c) \\
   &\quad \le \beta_t + (M - 1)\exp(-t).
   \end{aligned}
   $$
2. (There is a good codebook) There is a channel code $(f, g)$ with $M$ messages for the channel $W$ such that $p(f(m)) > 0$ for every message $m$ and
   $$
   \begin{aligned}
   &\operatorname{Err}(f, g) \\
   &\quad \le \beta_t + (M - 1)\exp(-t).
   \end{aligned}
   $$
   For $g$ one can take the threshold decoder of $f$, and one can also take a maximum-likelihood decoder of $f$.
3. ($n$ uses) Let $n$ be a natural number and $R$ the probability of the product probability space $((A \times B)^n, r^n)$. Write $(a_k, b_k)$ for the value of $z \in (A \times B)^n$ at $k$, and let $E_t$ be the set of all $z$ with
   $$
   \begin{aligned}
   &W(a_1, b_1) \cdots W(a_n, b_n) \\
   &\quad \le \exp(t)\,q(b_1) \cdots q(b_n).
   \end{aligned}
   $$
   Then there is a channel code $(f, g)$ with $M$ messages using the channel $W$ $n$ times such that $p(f(m)_i) > 0$ for all messages $m$ and all $i \in \{1, \dots, n\}$ and
   $$
   \begin{aligned}
   &\operatorname{Err}(f, g) \\
   &\quad \le R(E_t) + (M - 1)\exp(-t).
   \end{aligned}
   $$
4. (Logarithmic form) Let $\iota_{p,W} : A \times B \to \mathbb{R}$ be the function in the entry on the mutual information of an input distribution and a channel. That is, its value is $\ln \dfrac{W(a, b)}{q(b)}$ if $r(a, b) > 0$, and $0$ if $r(a, b) = 0$. Put $L_k(z) = \iota_{p,W}(z_k)$ ($1 \le k \le n$) on the probability space of (3). The random variables $L_1, \dots, L_n$ are mutually independent, all have the same distribution as the random variable $\iota_{p,W}$ on $(A \times B, r)$, and
   $$
   R(E_t) = R\Bigl(\sum_{k=1}^{n} L_k \le t\Bigr).
   $$
   Hence, for the $(f, g)$ of (3),
   $$
   \begin{aligned}
   \operatorname{Err}(f, g) &\le R\Bigl(\sum_{k=1}^{n} L_k \le t\Bigr) \\
   &\quad + (M - 1)\exp(-t).
   \end{aligned}
   $$
:::

## 직관

오류 확률이 작은 부호화를 하나 직접 만들기는 어렵습니다. 그 대신 부호어를 아무렇게나 골라 보고 오류 확률의 평균을 잽니다. 평균이 작으면 적어도 하나는 평균 이하이므로, 좋은 부호화가 있다는 것을 알게 됩니다. 어느 것이 좋은지는 말해 주지 않습니다. 부호책은 유한 개이므로 여기서 말하는 평균은 유한 합입니다.

받는 쪽은 부호어 $a$마다 "$a$를 보냈을 때 $y$를 받을 확률 $W(a, y)$가, 보낸 것을 모를 때 $y$를 받을 확률 $q(y)$보다 훨씬 큰가"를 묻습니다. 훨씬 크다는 것의 기준이 $\exp(t)$배입니다. 이 기준을 넘는 부호어가 하나뿐이면 그것을 답합니다.

이 복호가 틀리는 길은 둘입니다. 보낸 부호어가 기준을 넘지 못하거나, 보내지 않은 부호어가 기준을 넘는 것입니다. 앞의 일의 확률은 평균을 내면 $\beta_t$입니다. 뒤의 일은 다음 셈으로 어림합니다. 보내지 않은 부호어 $a'$은 받은 $y$와 상관없이 골랐으므로 쌍 $(a', y)$의 확률은 $p(a')\,q(y)$이고, 기준을 넘는 쌍에서는 $q(y)$가 $\exp(-t)\,W(a', y)$보다 작습니다. 그래서 기준을 넘을 확률은 $\exp(-t)$ 이하이고, 보내지 않은 부호어는 $M - 1$개입니다.

문턱 $t$를 올리면 문턱 집합이 줄거나 그대로이므로 $\beta_t$는 작아지지 않고, $M \ge 2$이면 둘째 항은 작아집니다. 채널을 여러 번 쓰면 (4)의 합 $L_1 + \cdots + L_n$은 평균 근처에 모입니다. $\iota_{p,W}$의 평균이 양수이고 $M$이 너무 크지 않으면, $t$를 합의 평균보다 조금 작게 잡아 두 항을 함께 작게 할 수 있습니다.

## 증명

:::idea
문턱 복호가 메시지 $m$에서 틀리면 보낸 부호어가 문턱 집합에 들지 않았거나 다른 부호어가 들었다. 두 경우의 확률을 부호책에 걸쳐 평균하면, 앞의 것은 부호어 하나의 분포만, 뒤의 것은 독립인 두 부호어의 분포만 쓴다. 평균 이하인 부호책이 있다는 것으로 (2)를 얻고, 채널 $W^n$에 (2)를 쓴 것이 (3)이다.
:::

:::hint
$g_c(y) \ne m$이고 $(c(m), y) \in S_t$이면, $(c(k), y) \in S_t$인 $k \ne m$이 있어야 한다.
:::

:::hint
$(a', b) \in S_t$이면 $q(b) \le \exp(-t)\,W(a', b)$이다. 이것을 $p(a')$과 곱해 모두 더한다.
:::

:::hint
(4)에서 두 사건 $E_t$와 $\{L_1 + \cdots + L_n \le t\}$는 확률이 $0$인 $z$에서만 다를 수 있다.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (7)"처럼, [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 번호를 "채널의 (4)"처럼 쓴다. 표본공간이 모두 유한집합이므로 확률과 기댓값은 유한 합이다([[discrete-probability-space|이산 확률공간]]의 (3), [[expectation|기댓값]]의 (3)의 (iii)). $(A^M, p^M)$ 위의 기댓값을 $\mathbb{E}$로 쓴다.

**부호어의 분포.** 메시지 $m$에 대하여 $X_m(c) = c(m)$으로 두면 $X_1, \dots, X_M$은 곱 확률공간의 좌표 함수이므로 [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)에 의해 서로 독립이고 모두 $(A, p)$를 따른다. $\varphi : A \to \mathbb{R}$의 값이 $0$ 이상이면 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)의 (i)에 의해
$$
\mathbb{E}(\varphi(X_m)) = \sum_{a \in A} p(a)\,\varphi(a)
$$
이다. 이것을 (가)라 하자. $k \ne m$이라 하자. 독립인 확률변수의 (4)의 (i), (1)의 (iv)에 의해 $X_m$과 $X_k$는 독립이므로, [[joint-distribution|결합분포와 주변분포]]의 (1)의 (i)에 의해 함수 $(X_m, X_k) : A^M \to A \times A$가 값 $(a, a')$을 가질 확률은 $p(a)\,p(a')$이다. 이 값들은 $0$ 이상이고 합의 (8)에 의해 합이 $1$이므로 $A \times A$ 위의 확률 질량 함수를 이룬다. 그래서 $\psi : A \times A \to \mathbb{R}$의 값이 $0$ 이상이면 같은 항목의 (4)의 (i)에 의해
$$
\begin{aligned}
&\mathbb{E}(\psi(X_m, X_k)) \\
&\quad = \sum_{(a, a') \in A \times A} p(a)\,p(a')\,\psi(a, a')
\end{aligned}
$$
이다. 이것을 (나)라 하자.

**1의 증명.** $(a, b) \in A \times B$에 대하여 $s(a, b)$를 $(a, b) \in S_t$이면 $1$, 아니면 $0$으로 정하자. 부호책 $c$와 메시지 $m$, $y \in B$를 잡고 $g_c(y) \ne m$이라 하자. $(c(m), y) \notin S_t$이거나, $(c(m), y) \in S_t$이다. 뒤의 경우 $(c(k), y) \in S_t$인 $k \ne m$이 있다. 없다면 $m$이 문턱 집합의 조건을 만족하는 하나뿐인 메시지여서 $g_c(y) = m$이 되기 때문이다. 어느 경우에나
$$
\begin{aligned}
1 &\le \bigl(1 - s(c(m), y)\bigr) \\
&\quad + \sum_{k \ne m} s(c(k), y)
\end{aligned}
$$
이다. 여기서 $\sum_{k \ne m}$은 $\{1, \dots, M\} - \{m\}$ 위의 합이다. 오른쪽은 $g_c(y) = m$일 때에도 $0$ 이상이므로, $W(c(m), y) \ge 0$을 곱하고 $y$에 대해 더하면 합의 (4)와 (5)의 (iii), (7)에 의해
$$
\begin{aligned}
&\operatorname{err}_m(c, g_c) \\
&\le \sum_{y \in B} W(c(m), y)\bigl(1 - s(c(m), y)\bigr) \\
&\quad + \sum_{k \ne m} \sum_{y \in B} W(c(m), y)\,s(c(k), y)
\end{aligned}
$$
이다. 부호책에 걸쳐 $p^M(c)$를 곱해 더한다. 첫 항은 $X_m(c)$만의 함수이므로 (가)와 합의 (7)에 의해 평균이
$$
\begin{aligned}
&\sum_{a \in A} p(a) \sum_{y \in B} W(a, y)\bigl(1 - s(a, y)\bigr) \\
&\quad = \sum_{(a, y) \in A \times B} r(a, y)\bigl(1 - s(a, y)\bigr) \\
&\quad = \beta_t
\end{aligned}
$$
이다. $k \ne m$인 항은 $(X_m(c), X_k(c))$만의 함수이므로 (나)와 합의 (7)에 의해 평균이
$$
\begin{aligned}
&\sum_{(a, a')} p(a)\,p(a') \\
&\qquad \cdot \sum_{y \in B} W(a, y)\,s(a', y) \\
&= \sum_{y \in B} \sum_{a' \in A} p(a')\,s(a', y) \\
&\qquad \cdot \sum_{a \in A} p(a)\,W(a, y) \\
&= \sum_{y \in B} \sum_{a' \in A} p(a')\,s(a', y)\,q(y)
\end{aligned}
$$
이다. $(a', y) \in S_t$이면 $\exp(t)\,q(y) < W(a', y)$이고, $\exp(-t) > 0$을 곱하면 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)에 의해 $q(y) < \exp(-t)\,W(a', y)$이다. $(a', y) \notin S_t$이면 $s(a', y) = 0$이다. 그래서 늘 $s(a', y)\,q(y) \le \exp(-t)\,W(a', y)$이고, 위의 평균은
$$
\begin{aligned}
&\exp(-t) \sum_{y \in B} \sum_{a' \in A} p(a')\,W(a', y) \\
&\quad = \exp(-t)
\end{aligned}
$$
이하이다(채널의 (1)의 (ii)). $k \ne m$인 $k$는 $M - 1$개이므로 첫 부등식이 나온다. 이것을 $m$에 대해 더해 $M$으로 나누고 합의 순서를 바꾸면 둘째 부등식이다.

**2의 증명.** $\kappa = \beta_t + (M - 1)\exp(-t)$로 두고 $T = \{c \in A^M : p^M(c) > 0\}$이라 하자. $p^M$의 값은 $0$ 이상이고 합이 $1$이므로 $\sum_{c \in T} p^M(c) = 1$이고 $T \ne \emptyset$이다. 모든 $c \in T$에서 $\operatorname{Err}(c, g_c) > \kappa$라면 $T$에 걸친 $p^M(c)\bigl(\operatorname{Err}(c, g_c) - \kappa\bigr)$의 합은 양수들의 합이어서 양수이고, 그러면
$$
\sum_{c \in A^M} p^M(c)\,\operatorname{Err}(c, g_c) > \kappa
$$
가 되어 (1)과 어긋난다. 그러므로 $\operatorname{Err}(f, g_f) \le \kappa$인 $f \in T$가 있다. $p(f(1)) \cdots p(f(M)) > 0$이므로 [[finite-product-of-reals|실수의 유한 곱]]의 (5)에 의해 모든 $p(f(m))$은 $0$이 아니고, 따라서 양수이다. $g^*$가 $f$의 최대 우도 복호이면 [[maximum-likelihood-decoding|최대 우도 복호]]의 (2)에 의해 $\operatorname{Err}(f, g^*) \le \operatorname{Err}(f, g_f) \le \kappa$이고, 그런 $g^*$는 같은 항목의 (1)에 의해 있다.

**3의 증명.** 채널의 (3)의 (i)에 의해 $W^n$은 $A^n$에서 $B^n$으로의 채널이고 $p^n$은 그 입력 분포이다. (2)를 $A^n$, $B^n$, $W^n$, $p^n$에 쓰자. 채널의 (4)의 (ii)에 의해 출력 분포는 $q^n$이므로, 이때의 문턱 집합은 $W^n(x, y) > \exp(t)\,q^n(y)$인 쌍 $(x, y)$ 전체이다. 채널의 (4)의 전단사 $\Psi$에서 $(x, y)$가 문턱 집합에 들지 않는 것은 정확히 $\Psi(x, y) \in E_t$일 때이므로, 채널의 (4)의 (i)에 의해 $\beta_t$ 자리에 오는 수는 $R(E_t)$이다. (2)의 채널 부호 $(f, g)$에서 $p^n(f(m)) = p(f(m)_1) \cdots p(f(m)_n) > 0$이므로 실수의 유한 곱의 (5)에 의해 각 $p(f(m)_i)$는 양수이다.

**4의 증명.** $z$에 $z_k$를 대응시키는 좌표 함수들은 독립인 확률변수의 (6)의 (i)에 의해 서로 독립이고 모두 $(A \times B, r)$를 따른다. 같은 항목의 (4)의 (ii)에 의해 $L_1, \dots, L_n$은 서로 독립이고, [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (5)의 (ii), (6)에 의해 모두 $\iota_{p,W}$과 같은 분포를 갖는다.

$r^n(z) > 0$인 $z$를 잡자. 실수의 유한 곱의 (5)에 의해 모든 $k$에서 $r(a_k, b_k) > 0$이고, 그러면 $W(a_k, b_k) > 0$, $q(b_k) > 0$이므로([[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]) $u_k = W(a_k, b_k)/q(b_k)$는 양수이고 $\ln u_k = L_k(z)$이다. 양수의 열의 곱은 양수이고, [[laws-of-logarithm|로그의 성질]]의 (1)과 끝항 떼기로 $n$에 대한 귀납법([[mathematical-induction]])을 쓰면
$$
\ln(u_1 \cdots u_n) = \sum_{k=1}^{n} L_k(z)
$$
이다. 실수의 유한 곱의 (3)에 의해 $W(a_1, b_1) \cdots W(a_n, b_n)$은 $u_1 \cdots u_n$과 $q(b_1) \cdots q(b_n)$의 곱이고, 뒤의 것은 양수이다. 따라서 $z \in E_t$인 것은 정확히 $u_1 \cdots u_n \le \exp(t)$일 때이고, [[natural-logarithm]]의 (3)과 [[exponential-function|지수함수]]의 (1)에 의해 이것은 정확히 $\sum_{k=1}^{n} L_k(z) \le t$일 때이다.

그러므로 $E_t$와 $\{\sum_{k=1}^{n} L_k \le t\}$는 $r^n(z) = 0$인 $z$에서만 다를 수 있다. 그런 $z$의 질량은 $0$이므로 두 사건의 확률은 같다. 마지막 부등식은 (3)에 이것을 넣은 것이다.
:::

## 예시와 반례

:::example[잡음 없는 채널에서 부호어 둘 고르기]
$|A| = 10$인 잡음 없는 채널에서 $p$를 균등 분포, $M = 2$, $t = \ln 9$라 합시다. $q(b) = 1/10$이므로 $\exp(t)\,q(b) = 9/10$이고, 문턱 집합은 $(a, a)$ 꼴의 쌍 전체입니다. 그래서 $\beta_t = 0$이고 (1)의 어림은 $1/9$입니다. 실제 평균을 셈해 봅시다. 두 부호어가 다르면 문턱 복호는 틀리지 않습니다. 두 부호어가 같으면 복호는 늘 $1$을 내므로 평균 오류 확률은 $1/2$입니다. 두 부호어가 같을 확률은 $1/10$이므로 부호책에 걸친 평균은 $1/20$이고, 어림 $1/9$보다 작습니다.
:::

:::example[이진 대칭 채널에서 문턱 정하기]
오류가 $1/10$인 이진 대칭 채널을 $10$번 쓰고 $p$를 균등 분포, $M = 2$라 합시다. 모든 $y$에서 $q^{10}(y) = 2^{-10}$이고, $d$자리가 바뀐 $y$에서 $W^{10}(x, y)/q^{10}(y) = 2^{10}\,(1/10)^d (9/10)^{10 - d}$입니다. 이 값은 $d = 2$에서 약 $4.41$, $d = 3$에서 약 $0.49$이므로 $t = \ln 4$로 두면 문턱을 넘는 것은 정확히 $d \le 2$일 때입니다. 세 자리 이상이 바뀔 확률은 약 $0.0702$이므로 (3)은 평균 오류 확률이 $0.0702 + 1/4$, 곧 약 $0.32$ 이하인 채널 부호가 있다고 말합니다. $40$번 쓰고 $t = \ln 377$로 두면 여덟 자리까지가 문턱을 넘고, 어림은 약 $0.0181$로 작아집니다.
:::

:::counterexample[어림을 만족하지 않는 부호책]
첫 예시의 채널에서 $c(1) = c(2)$인 부호책의 평균 오류 확률은 $1/2$로 어림 $1/9$보다 큽니다. 이런 부호책도 확률이 양수입니다. (1)은 평균에 대한 말이고, (2)가 주는 것은 어림을 만족하는 부호책이 적어도 하나 있다는 것입니다.
:::

## 확인 질문

:::check[$M \ge 2$이고 $t \le 0$이면 이 정리는 무엇을 말하는가?]
아무것도 새로 말하지 않습니다. $\exp(-t) \ge 1$이므로 오른쪽이 $1$ 이상이고, 평균 오류 확률은 늘 $1$ 이하이기 때문입니다.
:::

:::check[(1)의 증명에서 부호어들이 독립이라는 것은 어디에 쓰이는가?]
둘째 항에서만 쓰입니다. 보낸 부호어와 다른 부호어 하나의 쌍이 독립이라는 것만 쓰므로, 부호어들이 쌍마다 독립이고 각각 $p$를 따르기만 하면 같은 어림이 나옵니다. 첫 항은 부호어 하나의 분포만 씁니다.
:::

:::check[$M = 1$이면 (2)의 어림과 실제 오류 확률은 어떻게 다른가?]
어림은 $\beta_t$이고 $0$보다 클 수 있지만, 메시지가 하나뿐이면 복호는 늘 $1$을 내므로 평균 오류 확률은 $0$입니다.
:::
