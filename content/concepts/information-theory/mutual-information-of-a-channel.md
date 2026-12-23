---
title: 입력 분포와 채널의 상호정보량
title_en: Mutual Information of an Input Distribution and a Channel
aliases: [채널의 상호정보량, 채널이 전하는 정보량, mutual information of a channel, input-output mutual information]
kind: theorem
proof: full
field: information-theory
msc: ["94A15", "94A40"]
level: undergrad
summary: 입력 분포 p 와 채널 W 의 상호정보량 I(p; W)를 출력 분포의 엔트로피에서 행의 엔트로피의 평균을 뺀 수로 정한다. 보낸 글자와 받은 글자의 상호정보량과 같은 수임을 보이고, 행과 출력 분포의 상대 엔트로피의 평균으로도, 결합분포 위의 함수의 기댓값으로도 적는다. 범위와 등호 조건, 입력 분포에 대한 오목성과 연속, 입력을 함수로 넣을 때의 식을 함께 다룬다.
requires: [set, function, function-composition, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, cartesian-product, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, natural-logarithm, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, joint-distribution, expectation, integers-modulo-n, matrix-game, metric-space-examples, composition-of-continuous-maps, continuity-in-metric-spaces, continuity-of-maps-into-rn, entropy-of-a-finite-distribution, bounds-of-entropy, binary-entropy-function, concavity-of-entropy, grouping-property-of-entropy, joint-and-conditional-entropy, relative-entropy, mutual-information, discrete-memoryless-channel]
sources:
  - ref: infotheo-rocq-formalization
    loc: "information_theory/channel.v:20–28, 168–192, 293–342; information_theory/entropy_convex.v:286–339; information_theory/entropy.v:862–940"
    checked: original
    note: "channel.v 는 입력 분포 P 와 채널 W 의 상호정보량을 P 의 엔트로피와 출력 분포의 엔트로피의 합에서 결합분포의 엔트로피를 뺀 수로 정하고(328–329줄), 채널의 조건부 엔트로피가 행의 엔트로피의 평균이라는 것을 cond_entropy_chanE2(311–318줄)로 증명한다. 두 식을 합치면 이 항목의 정의와 같은 수이다. 결합분포의 상호정보량과 같다는 mutual_info_chanE(338–342줄)가 (1)에 해당한다. 입력 분포에 대하여 오목하다는 (5)의 부등식은 entropy_convex.v 의 mutual_information_concave 이고, 출처도 출력의 엔트로피가 오목하고 조건부 엔트로피가 일차라는 것으로 증명한다. entropy.v 는 결합분포의 상호정보량을 상대 엔트로피로 정의한다(869줄). 쌍에 걸친 합으로 쓴 mutual_infoE0(880–886줄)이 (3)과, 0 이상이라는 mutual_info_ge0 과 0 일 조건 mutual_info0P(931–938줄)이 (4)의 (i)의 앞부분과 견줄 진술이다. 출처의 로그는 밑이 2 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
채널, 행 $W(a, \cdot)$, 입력 분포, 결합분포, 출력 분포 $pW$는 [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 것이고, $\operatorname{PM}(A)$, $\operatorname{supp} p$, 엔트로피 $\operatorname{H}$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. 두 함수의 상호정보량 $\operatorname{I}(X; Y)$는 [[mutual-information|상호정보량]]의 것이고, "지배된다"와 $\operatorname{D}(p \,\|\, q)$는 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 것이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다. 아래에서 $A$, $B$는 공집합이 아닌 유한집합, $W$는 $A$에서 $B$로의 채널, $p \in \operatorname{PM}(A)$는 입력 분포이고 $r$는 $p$와 채널 $W$의 결합분포이다. 곧 $r(a, b) = p(a)\,W(a, b)$이다.

**입력 분포와 채널의 상호정보량.** 행 $W(a, \cdot)$와 출력 분포 $pW$는 $\operatorname{PM}(B)$의 원소이다. 실수
$$
\begin{aligned}
&\operatorname{I}(p; W) = \operatorname{H}(pW) \\
&\qquad - \sum_{a \in A} p(a) \operatorname{H}(W(a, \cdot))
\end{aligned}
$$
를 $p$와 채널 $W$의 **상호정보량**이라 한다. 세미콜론 오른쪽이 채널이면 이 뜻이고, 함수이면 두 함수의 상호정보량이다.

**결합분포 위의 함수 $\iota_{p,W}$.** $r(a, b) > 0$이면 $W(a, b) > 0$이고 $(pW)(b) > 0$이다. 함수 $\iota_{p,W} : A \times B \to \mathbb{R}$를
$$
\begin{aligned}
&\iota_{p,W}(a, b) \\
&\quad = \begin{cases}
\ln \dfrac{W(a, b)}{(pW)(b)} & r(a, b) > 0 \\
0 & r(a, b) = 0
\end{cases}
\end{aligned}
$$
으로 정한다.

다음이 성립한다.

1. (보낸 글자와 받은 글자) $(\Omega, m)$이 이산 확률공간이고 $P$가 그 확률이며, 함수 $X : \Omega \to A$, $Y : \Omega \to B$가 모든 $a$, $b$에서 $P(X = a, Y = b) = r(a, b)$를 만족한다고 하자. 그러면
   $$
   \begin{aligned}
   &\operatorname{H}(X) = \operatorname{H}(p), \\
   &\operatorname{H}(Y) = \operatorname{H}(pW), \\
   &\operatorname{H}(Y \mid X) \\
   &\quad = \sum_{a \in A} p(a) \operatorname{H}(W(a, \cdot)), \\
   &\operatorname{I}(X; Y) = \operatorname{I}(p; W)
   \end{aligned}
   $$
   이다. $(\Omega, m) = (A \times B, r)$이고 $X(a, b) = a$, $Y(a, b) = b$이면 이 가정이 성립한다.
2. (행마다의 상대 엔트로피) $a \in \operatorname{supp} p$이면 $W(a, \cdot)$는 $pW$로 지배되고
   $$
   \begin{aligned}
   &\operatorname{I}(p; W) \\
   &= \sum_{a \in \operatorname{supp} p} p(a) \operatorname{D}(W(a, \cdot) \,\|\, pW)
   \end{aligned}
   $$
   이다.
3. (기댓값으로 쓴 꼴) 이산 확률공간 $(A \times B, r)$ 위의 확률변수 $\iota_{p,W}$의 [[expectation|기댓값]]은 $\operatorname{I}(p; W)$이다.
4. (범위와 등호)
   - (i) $0 \le \operatorname{I}(p; W)$이다. $\operatorname{I}(p; W) = 0$인 것은 정확히 모든 $a \in \operatorname{supp} p$에서 $W(a, \cdot) = pW$일 때이고, 또 정확히 $\operatorname{supp} p$의 모든 $a$, $a'$에서 $W(a, \cdot) = W(a', \cdot)$일 때이다.
   - (ii) $\operatorname{I}(p; W) \le \operatorname{H}(p) \le \ln |A|$이다. $\operatorname{I}(p; W) = \operatorname{H}(p)$인 것은 정확히 $\operatorname{supp} p$의 서로 다른 모든 $a$, $a'$과 모든 $b \in B$에서 $W(a, b)$와 $W(a', b)$ 가운데 적어도 하나가 $0$일 때이다.
   - (iii) $\operatorname{I}(p; W) \le \operatorname{H}(pW) \le \ln |B|$이다. $\operatorname{I}(p; W) = \operatorname{H}(pW)$인 것은 정확히 모든 $a \in \operatorname{supp} p$에서 $W(a, b) = 1$인 $b \in B$가 있을 때이다.
5. (입력 분포에 대하여 오목하다) $p' \in \operatorname{PM}(A)$이고 $0 \le t \le 1$이며 $u = (1 - t)p + tp'$이면
   $$
   \begin{aligned}
   &(1 - t)\operatorname{I}(p; W) + t \operatorname{I}(p'; W) \\
   &\quad \le \operatorname{I}(u; W)
   \end{aligned}
   $$
   이다. $0 < t < 1$일 때 등호가 성립하는 것은 정확히 $pW = p'W$일 때이다.
6. (입력을 함수로 넣기) $C$가 공집합이 아닌 유한집합, $f : C \to A$가 함수, $\mu \in \operatorname{PM}(C)$라 하자. $V(c, b) = W(f(c), b)$로 정한 $V$는 $C$에서 $B$로의 채널이다. $a \in A$에서의 값이 $f(c) = a$인 $c \in C$ 전체에 걸친 $\mu(c)$의 합인 함수를 $p_f$라 하면 $p_f \in \operatorname{PM}(A)$, $\mu V = p_f W$이고
   $$
   \operatorname{I}(\mu; V) = \operatorname{I}(p_f; W)
   $$
   이다. $f$가 단사일 필요는 없다.
7. (출력의 이름 바꾸기) $B'$이 유한집합이고 $\psi : B' \to B$가 전단사이면 $V(a, b') = W(a, \psi(b'))$으로 정한 $V$는 $A$에서 $B'$으로의 채널이고 $\operatorname{I}(p; V) = \operatorname{I}(p; W)$이다.
8. (연속) $s = |A|$이고 $h : \{1, \dots, s\} \to A$가 전단사라 하자. $u \in \operatorname{Mix}_s$([[matrix-game|행렬 게임]])에 대하여 $p_u(a) = u_{h^{-1}(a)}$로 정한 $p_u$는 $\operatorname{PM}(A)$의 원소이고, $\operatorname{PM}(A)$의 모든 원소는 $u \in \operatorname{Mix}_s$ 하나에 대한 $p_u$이다. $u$에서의 값이 $\operatorname{I}(p_u; W)$인 함수 $\operatorname{Mix}_s \to \mathbb{R}$는 연속이다. 여기서 $\operatorname{Mix}_s$에는 $\mathbb{R}^s$의 유클리드 거리의 부분공간 거리를 준다.
:::

:::english
Channels, rows $W(a, \cdot)$, input distributions, joint distributions and output distributions $pW$ are as in the entry on finite channels and $n$ uses of a channel; $\operatorname{PM}(A)$, $\operatorname{supp} p$ and the entropy $\operatorname{H}$ are as in the entry on the entropy of a finite probability distribution. The mutual information $\operatorname{I}(X; Y)$ of two functions is as in the entry on mutual information, and "dominated" and $\operatorname{D}(p \,\|\, q)$ are as in the entry on relative entropy. Sums are sums over finite sets. Below, $A$, $B$ are nonempty finite sets, $W$ is a channel from $A$ to $B$, $p \in \operatorname{PM}(A)$ is an input distribution, and $r$ is the joint distribution of $p$ and the channel $W$, that is, $r(a, b) = p(a)\,W(a, b)$.

**Mutual information of an input distribution and a channel.** The rows $W(a, \cdot)$ and the output distribution $pW$ are elements of $\operatorname{PM}(B)$. The real number
$$
\begin{aligned}
&\operatorname{I}(p; W) = \operatorname{H}(pW) \\
&\qquad - \sum_{a \in A} p(a) \operatorname{H}(W(a, \cdot))
\end{aligned}
$$
is called the **mutual information** of $p$ and the channel $W$. The symbol has this meaning when a channel stands to the right of the semicolon, and it is the mutual information of two functions when a function stands there.

**The function $\iota_{p,W}$ on the joint distribution.** If $r(a, b) > 0$, then $W(a, b) > 0$ and $(pW)(b) > 0$. Define $\iota_{p,W} : A \times B \to \mathbb{R}$ by
$$
\begin{aligned}
&\iota_{p,W}(a, b) \\
&\quad = \begin{cases}
\ln \dfrac{W(a, b)}{(pW)(b)} & r(a, b) > 0 \\
0 & r(a, b) = 0.
\end{cases}
\end{aligned}
$$

The following hold.

1. (The letter sent and the letter received) Let $(\Omega, m)$ be a discrete probability space with probability $P$, and let $X : \Omega \to A$, $Y : \Omega \to B$ be functions with $P(X = a, Y = b) = r(a, b)$ for all $a$, $b$. Then
   $$
   \begin{aligned}
   &\operatorname{H}(X) = \operatorname{H}(p), \\
   &\operatorname{H}(Y) = \operatorname{H}(pW), \\
   &\operatorname{H}(Y \mid X) \\
   &\quad = \sum_{a \in A} p(a) \operatorname{H}(W(a, \cdot)), \\
   &\operatorname{I}(X; Y) = \operatorname{I}(p; W).
   \end{aligned}
   $$
   The assumption holds if $(\Omega, m) = (A \times B, r)$, $X(a, b) = a$ and $Y(a, b) = b$.
2. (Relative entropy row by row) If $a \in \operatorname{supp} p$, then $W(a, \cdot)$ is dominated by $pW$, and
   $$
   \begin{aligned}
   &\operatorname{I}(p; W) \\
   &= \sum_{a \in \operatorname{supp} p} p(a) \operatorname{D}(W(a, \cdot) \,\|\, pW).
   \end{aligned}
   $$
3. (As an expected value) The expected value of the random variable $\iota_{p,W}$ on the discrete probability space $(A \times B, r)$ is $\operatorname{I}(p; W)$.
4. (Range and equality)
   - (i) $0 \le \operatorname{I}(p; W)$. We have $\operatorname{I}(p; W) = 0$ exactly when $W(a, \cdot) = pW$ for all $a \in \operatorname{supp} p$, and also exactly when $W(a, \cdot) = W(a', \cdot)$ for all $a, a' \in \operatorname{supp} p$.
   - (ii) $\operatorname{I}(p; W) \le \operatorname{H}(p) \le \ln |A|$. We have $\operatorname{I}(p; W) = \operatorname{H}(p)$ exactly when, for all distinct $a, a' \in \operatorname{supp} p$ and all $b \in B$, at least one of $W(a, b)$ and $W(a', b)$ is $0$.
   - (iii) $\operatorname{I}(p; W) \le \operatorname{H}(pW) \le \ln |B|$. We have $\operatorname{I}(p; W) = \operatorname{H}(pW)$ exactly when for every $a \in \operatorname{supp} p$ there is $b \in B$ with $W(a, b) = 1$.
5. (Concavity in the input distribution) If $p' \in \operatorname{PM}(A)$, $0 \le t \le 1$ and $u = (1 - t)p + tp'$, then
   $$
   \begin{aligned}
   &(1 - t)\operatorname{I}(p; W) + t \operatorname{I}(p'; W) \\
   &\quad \le \operatorname{I}(u; W).
   \end{aligned}
   $$
   When $0 < t < 1$, equality holds exactly when $pW = p'W$.
6. (Feeding the input through a function) Let $C$ be a nonempty finite set, $f : C \to A$ a function, and $\mu \in \operatorname{PM}(C)$. Then $V(c, b) = W(f(c), b)$ defines a channel $V$ from $C$ to $B$. Let $p_f$ be the function whose value at $a \in A$ is the sum of $\mu(c)$ over all $c \in C$ with $f(c) = a$. Then $p_f \in \operatorname{PM}(A)$, $\mu V = p_f W$, and
   $$
   \operatorname{I}(\mu; V) = \operatorname{I}(p_f; W).
   $$
   The function $f$ need not be injective.
7. (Renaming the output) If $B'$ is a finite set and $\psi : B' \to B$ is a bijection, then $V(a, b') = W(a, \psi(b'))$ defines a channel $V$ from $A$ to $B'$, and $\operatorname{I}(p; V) = \operatorname{I}(p; W)$.
8. (Continuity) Let $s = |A|$ and let $h : \{1, \dots, s\} \to A$ be a bijection. For $u \in \operatorname{Mix}_s$ (the entry on matrix games), the function $p_u(a) = u_{h^{-1}(a)}$ is an element of $\operatorname{PM}(A)$, and every element of $\operatorname{PM}(A)$ is $p_u$ for exactly one $u \in \operatorname{Mix}_s$. The function $\operatorname{Mix}_s \to \mathbb{R}$ whose value at $u$ is $\operatorname{I}(p_u; W)$ is continuous, where $\operatorname{Mix}_s$ has the subspace metric of the Euclidean metric of $\mathbb{R}^s$.
:::

## 직관

받는 쪽이 보는 글자는 두 가지 까닭으로 흩어져 있습니다. 보내는 쪽이 여러 글자를 섞어 보내기 때문이기도 하고, 채널이 글자를 바꾸기 때문이기도 합니다. $\operatorname{H}(pW)$는 받은 글자가 흩어진 정도 전체이고, $\operatorname{H}(W(a, \cdot))$는 보낸 글자가 $a$라는 것을 알 때에도 남는 흩어짐입니다. 뒤의 것을 평균해서 빼면 보낸 글자에 관한 몫만 남습니다. 이것이 $\operatorname{I}(p; W)$입니다.

같은 수를 (2)처럼 읽을 수도 있습니다. $a$를 보냈을 때의 분포 $W(a, \cdot)$가 평소의 분포 $pW$에서 멀리 떨어져 있을수록, 받은 글자를 보고 $a$였다는 것을 알아차리기 쉽습니다. 그 떨어진 정도를 상대 엔트로피로 재어 평균한 것이 상호정보량입니다.

(3)은 이 평균을 쌍 하나하나까지 풀어 쓴 것입니다. $W(a, b)/(pW)(b)$는 $a$를 보냈다는 것을 알 때 $b$를 받을 확률이 평소의 몇 배인지를 나타냅니다. 이 비가 $1$보다 작은 쌍도 있을 수 있어서 $\iota_{p,W}$의 값은 음수일 수도 있지만, 평균은 $0$ 이상입니다.

채널이 정해져 있을 때 보내는 쪽이 바꿀 수 있는 것은 $p$뿐입니다. (5)와 (8)은 $p$의 함수로 본 상호정보량이 오목하고 연속이라는 것입니다. 연속을 볼 때는 $\ln (pW)(b)$가 들어간 식보다 처음의 정의가 편합니다. 확률이 $0$으로 가는 곳에서 로그는 한없이 작아지지만, 엔트로피는 그곳에서도 연속이기 때문입니다.

## 증명

:::idea
결합분포를 따르는 두 함수에 [[mutual-information|상호정보량]]의 성질을 쓰면 (1), (2)와 범위가 나온다. 나머지는 $pW$가 $p$에 대하여 일차라는 것과 엔트로피의 성질이다.
:::

:::hint
(3)에서는 합을 $a$마다 묶는다. $p(a) = 0$인 $a$의 항은 모두 $0$이다.
:::

:::hint
(8)에서는 $p_u W$의 각 값이 $u$의 좌표들의 일차식이라는 것을 쓴다.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (5)"처럼, [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 번호를 "채널의 (1)"처럼, [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 번호를 "조건부의 (7)"처럼, [[mutual-information|상호정보량]]의 번호를 "상호정보량의 (3)"처럼, [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 번호를 "엔트로피의 (3)"처럼, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 번호를 "연속의 (2)"처럼 쓴다. $q = pW$로 줄여 쓴다. 채널의 (1)의 (i), (ii)에 의해 $W(a, \cdot), q \in \operatorname{PM}(B)$이고 $r \in \operatorname{PM}(A \times B)$이다.

**$\iota_{p,W}$이 정해진다.** $r(a, b) = p(a)\,W(a, b) > 0$이면 $W(a, b) \ne 0$이므로 $W(a, b) > 0$이고, 채널의 (1)의 (iii)에 의해 $q(b) \ge r(a, b) > 0$이다.

**(1)의 증명.** $X(\Omega) \subseteq A$, $Y(\Omega) \subseteq B$는 유한집합이다. 채널의 (2)에 의해 모든 $a$, $b$에서 $P(X = a) = p(a)$, $P(Y = b) = q(b)$이므로, 엔트로피의 (3)의 (i)에 의해 $\operatorname{H}(X) = \operatorname{H}(p)$, $\operatorname{H}(Y) = \operatorname{H}(q)$이다. $(X, Y)$는 $(A \times B, r)$를 따르므로 조건부의 (7)의 (iii)에 의해 $\operatorname{H}(Y \mid X) = \sum_{a \in A} p(a) \operatorname{H}(W(a, \cdot))$이다. 상호정보량의 (3)에 의해 $\operatorname{I}(X; Y) = \operatorname{H}(Y) - \operatorname{H}(Y \mid X) = \operatorname{I}(p; W)$이다. 마지막 문장은 채널의 (2)의 마지막 문장이다.

아래에서는 $(\Omega, m) = (A \times B, r)$, $X(a, b) = a$, $Y(a, b) = b$로 둔다.

**(2)의 증명.** 상호정보량의 (6)을 $S_0 = A$, $T_0 = B$로 쓰자. $\operatorname{supp} m_X = \operatorname{supp} p$이고, 채널의 (2)에 의해 $p(a) > 0$이면 그 항목의 $\nu_a$는 $W(a, \cdot)$이며 $\nu$는 $q$이다. 그래서 $W(a, \cdot)$는 $q$로 지배되고, (1)에 의해 구하는 등식이 나온다.

**(3)의 증명.** $A \times B$는 유한집합이므로 [[expectation|기댓값]]의 (3)의 (iii)에 의해 기댓값은 $\sum_{(a, b) \in A \times B} \iota_{p,W}(a, b)\,r(a, b)$이고, 합의 (7)에 의해 이것은 $\sum_{a \in A} \sum_{b \in B} \iota_{p,W}(a, b)\,r(a, b)$이다. $p(a) = 0$이면 안쪽의 항은 모두 $0$이다. $p(a) > 0$이면 $r(a, b) > 0$인 것은 정확히 $b \in \operatorname{supp} W(a, \cdot)$일 때이고, 그 밖의 $b$의 항은 $0$이므로 안쪽 합은
$$
\begin{aligned}
&p(a) \sum_{b \in \operatorname{supp} W(a, \cdot)} W(a, b) \ln \frac{W(a, b)}{q(b)} \\
&\quad = p(a) \operatorname{D}(W(a, \cdot) \,\|\, q)
\end{aligned}
$$
이다. 이것을 더하면 (2)에 의해 $\operatorname{I}(p; W)$이다.

**(4)의 증명.** (i) [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (2)에 의해 (2)의 각 항은 $0$ 이상이므로 합도 $0$ 이상이다. 합이 $0$이면 합의 (5)의 (iii)에 의해 각 항이 $0$이고, $p(a) > 0$이므로 $\operatorname{D}(W(a, \cdot) \,\|\, q) = 0$, 곧 $W(a, \cdot) = q$이다. 거꾸로 $\operatorname{supp} p$의 모든 $a$에서 $W(a, \cdot) = q$이면 합은 $0$이다. 이 조건이 성립하면 $\operatorname{supp} p$의 원소의 행은 모두 같다. 거꾸로 $\operatorname{supp} p$의 원소의 행이 모두 한 함수 $w$이면, $q(b) = \sum_{a \in \operatorname{supp} p} p(a)\,w(b) = w(b)$이므로 그 행은 모두 $q$이다.

(ii) (1)과 상호정보량의 (4)에 의해 $\operatorname{I}(p; W) \le \operatorname{H}(p)$이고, [[bounds-of-entropy|엔트로피의 범위]]의 (2)에 의해 $\operatorname{H}(p) \le \ln |A|$이다. 앞의 등호는 정확히 $\operatorname{H}(X \mid Y) = 0$일 때 성립하고, 조건부의 (4)에 의해 이것은 정확히 $q(b) > 0$인 모든 $b$에 대하여 $P(X = c \mid Y = b) = 1$, 곧 $r(c, b) = q(b)$인 $c \in A$가 있을 때이다. $q(b)$는 $0$ 이상인 수 $r(a, b)$ ($a \in A$)의 합이므로, 그런 $c$가 있는 것은 정확히 $r(a, b) > 0$인 $a$가 하나뿐일 때이다. $q(b) = 0$인 $b$에서는 $r(a, b) > 0$인 $a$가 없다. 그래서 등호가 성립하는 것은 정확히 $b \in B$마다 $p(a) > 0$이고 $W(a, b) > 0$인 $a$가 많아야 하나일 때이고, 이것이 진술의 조건이다.

(iii) (1)과 상호정보량의 (4)에 의해 $\operatorname{I}(p; W) \le \operatorname{H}(q)$이고, 엔트로피의 범위의 (2)에 의해 $\operatorname{H}(q) \le \ln |B|$이다. 정의에 의해 앞의 등호는 정확히 $\sum_{a \in A} p(a) \operatorname{H}(W(a, \cdot)) = 0$일 때 성립한다. 각 항이 $0$ 이상이므로 이것은 정확히 모든 $a \in \operatorname{supp} p$에서 $\operatorname{H}(W(a, \cdot)) = 0$일 때이고, 엔트로피의 범위의 (1)에 의해 정확히 $W(a, b) = 1$인 $b$가 있을 때이다.

**(5)의 증명.** [[concavity-of-entropy|엔트로피의 오목]]의 (1)에 의해 $u \in \operatorname{PM}(A)$이다. 합의 (4)의 (i)에 의해
$$
\begin{aligned}
&uW = (1 - t)\,pW + t\,p'W, \\
&\sum_{a \in A} u(a) \operatorname{H}(W(a, \cdot)) \\
&\quad = (1 - t) \sum_{a \in A} p(a) \operatorname{H}(W(a, \cdot)) \\
&\qquad + t \sum_{a \in A} p'(a) \operatorname{H}(W(a, \cdot))
\end{aligned}
$$
이다. 따라서 오른쪽에서 왼쪽을 뺀 차 $\operatorname{I}(u; W) - (1 - t)\operatorname{I}(p; W) - t\operatorname{I}(p'; W)$는
$$
\begin{aligned}
&\operatorname{H}\bigl((1 - t)\,pW + t\,p'W\bigr) \\
&\quad - (1 - t)\operatorname{H}(pW) - t \operatorname{H}(p'W)
\end{aligned}
$$
이다. 같은 항목의 (2)에 의해 이 수는 $0$ 이상이고, $0 < t < 1$일 때 $0$인 것은 정확히 $pW = p'W$일 때이다.

**(6)의 증명.** $c$의 행은 $W(f(c), \cdot)$이므로 $V$는 채널이다. [[grouping-property-of-entropy|엔트로피의 묶음 성질]]의 (1)을 $f : C \to A$와 $\mu$에 쓰면 $p_f \in \operatorname{PM}(A)$이다. $F : A \to \mathbb{R}$가 함수이면, 합의 (6)으로 $C$를 $f$의 값에 따라 나누어 더할 때
$$
\sum_{c \in C} \mu(c)\,F(f(c)) = \sum_{a \in A} p_f(a)\,F(a)
$$
이다. $F(a) = W(a, b)$로 두면 $(\mu V)(b) = (p_f W)(b)$이고, $F(a) = \operatorname{H}(W(a, \cdot))$로 두면 두 상호정보량의 빼는 항이 같다.

**(7)의 증명.** $V$의 $a$의 행은 $W(a, \cdot) \circ \psi$이다. 엔트로피의 (2)에 의해 이것은 $\operatorname{PM}(B')$의 원소이고 엔트로피는 $\operatorname{H}(W(a, \cdot))$이다. $pV = (pW) \circ \psi$이므로 $\operatorname{H}(pV) = \operatorname{H}(pW)$이다. 두 식을 정의에 넣는다.

**(8)의 증명.** $\operatorname{Mix}_s = \operatorname{PM}(\{1, \dots, s\})$이므로 $u$에 $p_u = u \circ h^{-1}$을 대응시키는 것은 엔트로피의 (2)에 의해 $\operatorname{Mix}_s$에서 $\operatorname{PM}(A)$로의 함수이고, $p$에 $p \circ h$를 대응시키는 함수가 그 역함수이다.

$t = |B|$라 하고 전단사 $k : \{1, \dots, t\} \to B$를 하나 정하자. $u \in \mathbb{R}^s$와 $1 \le j \le t$에 대하여
$$
T_j(u) = \sum_{i=1}^{s} u_i\,W(h(i), k(j))
$$
로 두고, $T(u) = (T_1(u), \dots, T_t(u))$로 $T : \mathbb{R}^s \to \mathbb{R}^t$를 정한다. 좌표 함수는 연속의 (4)의 (i)에 의해 연속이고, 연속의 (2)에 의해 그 상수배와 합도 연속이므로 $T_j$는 연속이다. 연속의 (1), (5)에 의해 $T$를 $\operatorname{Mix}_s$로 제한한 함수도 연속이다. $u \in \operatorname{Mix}_s$이면 합의 (3)에 의해 $T_j(u) = (p_u W)(k(j))$, 곧 $T(u) = (p_u W) \circ k \in \operatorname{Mix}_t$이다. $\operatorname{Mix}_t$의 거리는 $\mathbb{R}^t$의 거리를 제한한 것이므로, [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 판정에 의해 $T$는 $\operatorname{Mix}_s$에서 $\operatorname{Mix}_t$로의 함수로 보아도 연속이다. 엔트로피의 (6)에 의해 $\operatorname{H} : \operatorname{Mix}_t \to \mathbb{R}$는 연속이고 엔트로피의 (2)에 의해 $\operatorname{H}(T(u)) = \operatorname{H}(p_u W)$이므로, [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $u$에서의 값이 $\operatorname{H}(p_u W)$인 함수는 연속이다.

빼는 항은 $\sum_{i=1}^{s} u_i \operatorname{H}(W(h(i), \cdot))$이므로 $T_j$와 같은 까닭으로 연속이다. 연속의 (2)에 의해 둘의 차도 연속이다.
:::

## 예시와 반례

:::example[이진 대칭 채널에 치우친 입력을 넣을 때]
오류가 $1/10$인 이진 대칭 채널에 $p(0) = 3/4$, $p(1) = 1/4$인 입력 분포를 씁니다. 출력 분포는 $(7/10, 3/10)$이고 두 행의 엔트로피는 모두 [[binary-entropy-function|이진 엔트로피 함수]]의 값 $\operatorname{h}(1/10)$입니다. 따라서
$$
\begin{aligned}
\operatorname{I}(p; W) &= \operatorname{h}(3/10) - \operatorname{h}(1/10) \\
&\approx 0.2858
\end{aligned}
$$
입니다. 비트로 세면 약 $0.412$입니다. 균등한 입력 분포로 바꾸면 출력 분포가 $(1/2, 1/2)$이 되어 $\ln 2 - \operatorname{h}(1/10) \approx 0.3681$로 커집니다.
:::

:::example[음수인 값도 갖는 함수의 평균]
오류가 $1/10$인 이진 대칭 채널에 균등한 입력 분포를 쓰면, 바르게 전해진 쌍에서 $\iota_{p,W}$의 값은 $\ln \frac{9/10}{1/2} = \ln \frac{9}{5} \approx 0.5878$이고 바뀐 쌍에서는 $\ln \frac{1}{5} \approx -1.6094$입니다. 앞의 쌍의 확률은 모두 합해 $9/10$, 뒤의 쌍은 $1/10$이므로 평균은
$$
\frac{9}{10} \ln \frac{9}{5} - \frac{1}{10} \ln 5 \approx 0.3681
$$
입니다. (3)이 말하는 대로 위 예의 마지막 수와 같습니다.
:::

:::counterexample[보내지 않는 글자의 행이 지배되지 않는 경우]
$A = \{1, 2, 3\}$에서 $B = \{1, 2\}$로의 채널 $W$의 행이 차례로 $(1, 0)$, $(1, 0)$, $(0, 1)$이고 $p = (1/2, 1/2, 0)$이라 합시다. 출력 분포는 $(1, 0)$입니다. 글자 $3$의 행은 $2$에서 값이 $1$인데 출력 분포의 값은 $0$이므로 출력 분포로 지배되지 않습니다. 그래서 (2)의 합은 $\operatorname{supp} p$ 위에서만 뜻이 있습니다. 세 행이 모두 같지는 않지만 $\operatorname{supp} p$ 위에서는 같으므로 $\operatorname{I}(p; W) = 0$입니다.
:::

## 확인 질문

:::check[$p$가 한 점 $a_0$에 몰려 있으면 $\operatorname{I}(p; W)$는 얼마인가?]
$0$입니다. (4)의 (ii)에 의해 $\operatorname{I}(p; W) \le \operatorname{H}(p) = 0$입니다. 늘 같은 글자만 보내면 받은 글자가 아무리 흩어져 있어도 새로 알게 되는 것이 없습니다.
:::

:::check[잡음 없는 채널에서 $\operatorname{I}(p; W)$는 얼마인가?]
$\operatorname{H}(p)$입니다. 각 행은 한 점에 몰린 분포여서 엔트로피가 $0$이고 $pW = p$이므로 정의에서 바로 나옵니다.
:::

:::check[오류가 $1$인 이진 대칭 채널에서는 어떤가?]
역시 $\operatorname{H}(p)$입니다. 행의 엔트로피는 $\operatorname{h}(1) = 0$이고 출력 분포는 $p$의 두 값을 맞바꾼 것입니다. 늘 틀리게 전하는 채널은 늘 바르게 전하는 채널만큼 정보를 전합니다.
:::

:::check[$\mathbb{Z}_2$의 두 글자가 모두 쓰이고 두 행이 같으면 $\operatorname{I}(p; W)$는 얼마인가?]
(4)의 (i)에 의해 $0$입니다. 오류가 $1/2$인 이진 대칭 채널이 그런 채널입니다. 거꾸로 $p(0)$과 $p(1)$이 모두 양수이고 두 행이 다르면 $\operatorname{I}(p; W) > 0$입니다.
:::
