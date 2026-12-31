---
title: 영지식
title_en: Zero Knowledge
aliases: [영지식 증명, 모사기, 완전 영지식, 정직한 검증자에 대한 영지식, 대화의 기록, zero knowledge, simulator, perfect zero knowledge, honest-verifier zero knowledge]
kind: definition
field: computer-science
msc: ["94A60", "68Q10"]
level: undergrad
summary: 검증자가 대화에서 보는 것을 증거 없이 입력만으로 똑같은 분포로 만들어 낼 수 있으면, 대화는 검증자에게 새로 알려 주는 것이 없다. 이 생각을 크기를 잰 회로로 된 모사기로 정의하고, 정직한 검증자의 기록을 만들 수 있으면 어떤 검증자의 기록도 만들 수 있음을 증명한다. 그래프 동형의 규약이 영지식임을 보이고, 되풀이할 때의 오차를 구한다.
requires: [symmetric-encryption-scheme, one-time-pad, statistical-distance, graph-isomorphism-protocol, interactive-proof, boolean-circuit, uniform-distribution, independent-random-variables, random-variable-and-its-distribution, conditional-probability, graph, graph-isomorphism, symmetric-group, mathematical-induction]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "18.3절, Definition 75, Definition 76, p. 124–125; 18.4절, Theorem 77, p. 125–126; Theorem 78, p. 126–127; 19.2절, Theorem 80, p. 132"
    checked: original
    note: "출처의 모사기는 검증자의 도전이 맞을 때까지 되풀이하고 걸리는 시간의 평균을 잰다. 이 항목의 모사기는 한 번만 해 보고 맞지 않으면 중단하며, 중단하지 않았을 때의 분포가 정확히 같을 것을 요구한다. 되풀이하는 것은 (2)로 옮겨 통계적 거리로 적었다. (4)의 모사 방법은 출처와 같고, 회로의 크기는 이 항목에서 세었다. '완전 영지식인 규약에서 같은 입력 $x$에 증거가 둘 있으면 검증자는 증명자가 어느 증거를 쓰는지 알아낼 수 있나요?'의 답은 p. 124 의 witness indistinguishability 이다. 이차잉여의 규약에서 같은 방법으로 모사하는 것이 Theorem 80 이다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_14_zero_knowledge.md:238–246, #zkpdef; 268–318, #zkqrthm; 444–447"
    checked: original
    note: "출처는 검증자의 출력과 모사기의 출력을 계산으로 구별할 수 없다는 것으로 정의한다. 이 항목은 분포가 같다는 더 센 조건을 쓴다. 차례로 되풀이해도 영지식이 지켜진다는 정리는 313–318줄에 진술과 함께 연습으로 남아 있고, (3)이 그런 결과이다. 나란히 되풀이하면 영지식이 지켜지지 않을 수도 있다는 말(446줄)은 '나란히 할 때 커지는 중단 확률'과 이어진다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
무작위 원소와 "균등하다"는 [[symmetric-encryption-scheme|대칭 암호 체계]]의 것이고, 통계적 거리 $\operatorname{sd}$는 [[statistical-distance|통계적 거리]], 회로와 그 크기는 [[boolean-circuit|불 회로]], 세 걸음 규약, 증거, 첫말, 도전, 답은 [[graph-isomorphism-protocol|그래프 동형의 대화형 증명]]의 것이다.

이 항목에서 세 걸음 규약의 $I$, $A$, $E$, $Z$는 저마다 길이가 정해진 $0$과 $1$의 단어의 집합의 부분집합이고 $E \subseteq \{0, 1\}^\ell$, $\ell \ge 1$이다. 증명자도 규약에 넣어, $(x, w) \in R$마다 동전 $\rho$의 확률공간과 함수 $a_{x,w}(\rho)$, $z_{x,w}(\rho, e)$가 정해져 있다고 한다. 이것을 **정직한 증명자**라 한다.

**기록.** 함수 $v : A \to E$를 **검증자의 전략**이라 한다. 첫말을 보고 도전을 고르는 방법이며, 도전을 고르게 뽑지 않아도 된다. $(x, w) \in R$이고 $a = a_{x,w}(\rho)$, $e = v(a)$일 때
$$
\operatorname{View}_{x,w}(v) = \bigl(a,\ e,\ z_{x,w}(\rho, e)\bigr)
$$
를 $v$의 **기록**(view)이라 한다. 도전 $e$를 $\rho$와 독립이고 $E$에서 균등하게 뽑았을 때의 $(a, e, z_{x,w}(\rho, e))$는 **정직한 기록**이라 하고 $\operatorname{Hon}_{x,w}$로 쓴다.

**모사기.** **모사기**(simulator)는 유한개의 단어 위의 확률분포를 따르는 동전 $\tau$와 두 회로 $C_1$, $C_2$로 이루어진다. $C_1$은 $x\tau$를 받아 $a \in A$와 기억 $u$를 내고, $C_2$는 $u$와 $e \in E$를 받아 $z \in Z$와 한 글자 $f$를 낸다. 입력 $x$와 검증자의 전략 $v$에 대하여 $e = v(a)$로 두고
$$
\begin{aligned}
&\operatorname{Sim}_x(v) \\
&= \begin{cases} (a, e, z) & (f = 1) \\ \bot & (f = 0) \end{cases}
\end{aligned}
$$
으로 정한다. $\bot$은 기록이 아닌 한 원소이고 **중단**이라 읽는다. $C_1$과 $C_2$의 크기의 합을 모사기의 크기라 한다. 회로는 $w$를 받지 않고, 모든 $x$에서 같은 회로이다.

**영지식.** $0 \le \eta < 1$이고 $g$가 $0$ 이상인 정수라 하자. 크기가 $g$ 이하인 모사기가 있어, 모든 $(x, w) \in R$과 모든 $v : A \to E$에서 $P(\operatorname{Sim}_x(v) = \bot) \le \eta$이고 모든 기록 $\theta \in A \times E \times Z$에서
$$
\begin{aligned}
&P\bigl(\operatorname{Sim}_x(v) = \theta \mid \operatorname{Sim}_x(v) \ne \bot\bigr) \\
&= P\bigl(\operatorname{View}_{x,w}(v) = \theta\bigr)
\end{aligned}
$$
이면, 규약이 중단 확률이 $\eta$이고 모사의 크기가 $g$인 **완전 영지식**(perfect zero knowledge)이라 한다.

다음이 성립한다.

1. (정직한 검증자면 충분하다) 동전 $\tau$와 크기가 $g_0$인 회로가 있어, 모든 $(x, w) \in R$에서 그 회로가 $x\tau$에 대하여 내는 $(a, e', z)$가 $\operatorname{Hon}_{x,w}$와 같은 분포를 갖는다고 하자. 그러면 규약은 중단 확률이 $1 - 1/|E|$이고 모사의 크기가 $g_0 + 6\ell$인 완전 영지식이다. 이때 중단할 확률은 모든 $x$, $v$에서 정확히 $1 - 1/|E|$이다.
2. (다시 해 보기) 규약이 중단 확률이 $\eta$인 완전 영지식이고 $k$가 자연수라 하자. 서로 독립인 새 동전으로 모사기를 $k$번 돌려, 중단하지 않은 첫 결과를 내고 모두 중단하면 정해진 기록 $\theta_0$을 내는 것을 $\operatorname{Sim}^k_x(v)$라 하면
   $$
   \begin{aligned}
   &\operatorname{sd}\bigl(\operatorname{Sim}^k_x(v), \operatorname{View}_{x,w}(v)\bigr) \\
   &\le \eta^k
   \end{aligned}
   $$
   이다.
3. (차례로 되풀이하기) 규약이 (2)와 같고 $t$가 자연수라 하자. 정직한 증명자가 같은 $x$, $w$와 서로 독립인 새 동전으로 규약을 $t$번 차례로 하고, 검증자는 $i$번째 도전을 앞의 기록 $i - 1$개와 $i$번째 첫말의 함수로 고른다고 하자. 기록 $t$개의 열과, 매번 증명자 대신 (2)의 모사기를 새 동전으로 써서 만든 열의 통계적 거리는 $t\eta^k$ 이하이다.
4. (그래프의 동형) $n$이 자연수라 하자. 꼭짓점 집합이 $\{1, \dots, n\}$인 그래프를 길이 $n^2$인 단어로, 치환 $\psi$를 $\psi(j) = i$인 자리 $(i, j)$에서만 $1$인 길이 $n^2$인 단어로 적으면, 그래프 동형의 대화형 증명의 (4)의 규약은 중단 확률이 $\frac{1}{2}$이고 모사의 크기가 $11n^4$인 완전 영지식이다.
:::

:::english
In this entry the sets $I$, $A$, $E$, $Z$ of a three-move protocol are sets of $0$-$1$ words, each of a fixed length, with $E \subseteq \{0, 1\}^\ell$, $\ell \ge 1$. The prover is part of the protocol: for each $(x, w) \in R$ a probability space of coins $\rho$ and functions $a_{x,w}(\rho)$, $z_{x,w}(\rho, e)$ are given. This is the **honest prover**.

**Views.** A function $v : A \to E$ is a **strategy of the verifier**: a way of choosing the challenge after seeing the first message, not necessarily uniformly. For $(x, w) \in R$, with $a = a_{x,w}(\rho)$ and $e = v(a)$, the triple $\operatorname{View}_{x,w}(v) = (a, e, z_{x,w}(\rho, e))$ is the **view** of $v$. With $e$ drawn independently of $\rho$ and uniform on $E$, the triple $(a, e, z_{x,w}(\rho, e))$ is the **honest view** $\operatorname{Hon}_{x,w}$.

**Simulators.** A **simulator** consists of coins $\tau$ following a probability distribution on finitely many words and two circuits $C_1$, $C_2$. From $x\tau$ the circuit $C_1$ computes $a \in A$ and a memory word $u$; from $u$ and $e \in E$ the circuit $C_2$ computes $z \in Z$ and one letter $f$. For an input $x$ and a verifier strategy $v$ put $e = v(a)$, and let $\operatorname{Sim}_x(v)$ be $(a, e, z)$ if $f = 1$ and $\bot$ if $f = 0$. Here $\bot$ is an element that is not a view, read **abort**. The size of the simulator is the sum of the sizes of $C_1$ and $C_2$. The circuits do not receive $w$ and are the same for all $x$.

**Zero knowledge.** Let $0 \le \eta < 1$ and let $g$ be a nonnegative integer. The protocol is **perfect zero knowledge** with abort probability $\eta$ and simulation size $g$ if there is a simulator of size at most $g$ such that for all $(x, w) \in R$ and all $v : A \to E$ we have $P(\operatorname{Sim}_x(v) = \bot) \le \eta$ and $P(\operatorname{Sim}_x(v) = \theta \mid \operatorname{Sim}_x(v) \ne \bot) = P(\operatorname{View}_{x,w}(v) = \theta)$ for every $\theta \in A \times E \times Z$.

The following hold.

1. (The honest verifier suffices) Suppose there are coins $\tau$ and a circuit of size $g_0$ whose output $(a, e', z)$ on $x\tau$ has the same distribution as $\operatorname{Hon}_{x,w}$ for all $(x, w) \in R$. Then the protocol is perfect zero knowledge with abort probability $1 - 1/|E|$ and simulation size $g_0 + 6\ell$, and the probability of aborting is exactly $1 - 1/|E|$ for all $x$, $v$.
2. (Trying again) Let the protocol be perfect zero knowledge with abort probability $\eta$ and $k$ a natural number. Let $\operatorname{Sim}^k_x(v)$ run the simulator $k$ times with fresh, mutually independent coins and output the first result that is not an abort, or a fixed view $\theta_0$ if all abort. Then $\operatorname{sd}(\operatorname{Sim}^k_x(v), \operatorname{View}_{x,w}(v)) \le \eta^k$.
3. (Sequential repetition) Let the protocol be as in (2) and $t$ a natural number. Let the honest prover carry out the protocol $t$ times in sequence with the same $x$, $w$ and fresh, mutually independent coins, the verifier choosing the $i$th challenge as a function of the $i - 1$ earlier views and the $i$th first message. The statistical distance between the sequence of $t$ views and the sequence obtained by using the simulator of (2) with fresh coins in place of the prover each time is at most $t\eta^k$.
4. (Graph isomorphism) Let $n$ be a natural number. Write graphs with vertex set $\{1, \dots, n\}$ as words of length $n^2$, and a permutation $\psi$ as the word of length $n^2$ with $1$ exactly at the places $(i, j)$ with $\psi(j) = i$. Then the graph isomorphism protocol is perfect zero knowledge with abort probability $\frac{1}{2}$ and simulation size $11n^4$.
:::

## 직관

요술쟁이가 동전의 앞뒤를 맞히는 동영상을 보여 줍니다. 그런데 우리도 그런 동영상을 만들 수 있습니다. 아무렇게나 말하고 동전을 던져, 맞은 장면만 남기면 됩니다. 스스로 만들 수 있는 동영상에서는 요술에 관해 배울 것이 없습니다. 영지식은 이 생각을 정의로 옮긴 것입니다. 검증자가 본 것과 똑같은 분포의 기록을 증거 없이 만들어 낼 수 있다면, 그 기록에서 얻는 것은 처음부터 혼자서도 얻을 수 있던 것입니다.

그러면 검증자는 왜 설득될까요? 실제의 대화에서는 순서가 지켜지기 때문입니다. 첫말이 먼저 정해지고 도전이 나중에 나옵니다. 모사기는 도전을 먼저 정하고 거기에 맞는 첫말을 만든 뒤, 도전이 어긋나면 그 장면을 버립니다. 대화의 상대는 장면을 버릴 수 없습니다.

모사기의 크기를 재는 데에는 까닭이 있습니다. 크기를 따지지 않으면 모사기가 $x$에서 증거를 찾아내어 증명자 노릇을 할 수 있을 때가 있고, 그런 모사는 아무것도 말해 주지 않습니다. 그래서 정의는 모사기의 크기 $g$를 늘 함께 적습니다. 검증자의 전략 $v$를 크기 $s$인 회로가 계산하면 모사기와 $v$를 이은 전체의 크기는 $g + s$입니다. 증거를 찾는 데 드는 크기보다 이 수가 훨씬 작을 때 정의가 뜻을 갖습니다.

검증자가 동전을 쓰거나 따로 아는 것이 있어도 정의는 그대로 쓰입니다. 동전과 아는 것을 고정할 때마다 하나의 $v$이고, 등식은 모든 $v$에서 성립하기 때문입니다.

## 성질의 증명

:::proof
"고정하기"는 [[symmetric-encryption-scheme|대칭 암호 체계]]의 (1)이고 "거리 (n)"은 [[statistical-distance|통계적 거리]]의 번호이다.

**(1)** 주어진 회로를 $C_1$로 삼아 $a$를 내고 $u = (e', z)$를 기억한다. $C_2$는 $e' = e$이면 $f = 1$, 아니면 $f = 0$으로 하고 $z$를 그대로 낸다. 두 글자 $p$, $q$가 같은지는 $(p \wedge q) \vee (\neg p \wedge \neg q)$로 게이트 $5$개이면 알 수 있고 $\ell$개의 결과를 AND 게이트 $\ell - 1$개로 묶으므로 $C_2$의 크기는 $6\ell - 1$이다.

$(x, w) \in R$, $v : A \to E$, $\theta = (a, e, z) \in A \times E \times Z$라 하고
$$
\begin{aligned}
r = P\bigl(&a_{x,w}(\rho) = a, \\
&z_{x,w}(\rho, e) = z\bigr)
\end{aligned}
$$
라 하자. 정직한 기록에서 도전은 $\rho$와 독립이고 균등하므로 $P(\operatorname{Hon}_{x,w} = \theta) = r/|E|$이다. $v(a) \ne e$이면 $\operatorname{Sim}_x(v) = \theta$일 수도 $\operatorname{View}_{x,w}(v) = \theta$일 수도 없다. $v(a) = e$이면 $\operatorname{Sim}_x(v) = \theta$인 것은 회로의 출력이 $\theta$라는 것이므로 그 확률은 $r/|E|$이고, $P(\operatorname{View}_{x,w}(v) = \theta) = r$이다. 그러므로 언제나
$$
\begin{aligned}
&P(\operatorname{Sim}_x(v) = \theta) \\
&= \frac{1}{|E|}P(\operatorname{View}_{x,w}(v) = \theta)
\end{aligned}
$$
이다. $\theta$에 대해 더하면 중단하지 않을 확률은 정확히 $1/|E|$이고, 이것으로 나누면 정의의 등식이다.

**(2)** 모사기가 한 번에 중단할 확률을 $\eta'$이라 하자. $\eta' \le \eta$이다. $j$번째에 처음으로 중단하지 않는 사건이 주어졌을 때 그 결과의 분포는 $\operatorname{View}_{x,w}(v)$의 분포이다. 따라서
$$
\begin{aligned}
&P(\operatorname{Sim}^k_x(v) = \theta) \\
&= (1 - \eta'^k)P(\operatorname{View}_{x,w}(v) = \theta) \\
&\quad + \eta'^k [\theta = \theta_0]
\end{aligned}
$$
이다. $[\theta = \theta_0]$은 $\theta = \theta_0$이면 $1$, 아니면 $0$이다. $P(\operatorname{View}_{x,w}(v) = \theta)$를 뺀 것의 절댓값은 $\eta'^k\bigl|[\theta = \theta_0] - P(\operatorname{View}_{x,w}(v) = \theta)\bigr|$이고, 더해서 반으로 나누면 상수인 $\theta_0$과 기록의 거리에 $\eta'^k$을 곱한 것이다. 거리 (2)에 의해 이것은 $\eta'^k \le \eta^k$ 이하이다.

**(3)** $i$번째까지의 기록의 열을 $V_i$, 모사로 만든 열을 $S_i$라 하고 $\operatorname{sd}(S_i, V_i) \le i\eta^k$을 $i$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $i = 0$이면 둘 다 빈 열이다. $i \ge 1$이라 하자. 앞의 열을 $h$로 고정하면 $i$번째 검증자는 하나의 전략 $v_h$이다. $S_{i-1}$ 뒤에 정직한 증명자와의 진짜 기록 $\operatorname{View}_{x,w}(v_h)$를 새 동전으로 붙인 열을 $T$라 하자. $V_i$와 $T$는 $V_{i-1}$과 $S_{i-1}$에, 그것과 독립인 같은 분포의 동전과 같은 함수를 씌운 것이므로 거리 (3)의 (ii)에 의해 $\operatorname{sd}(T, V_i) \le (i - 1)\eta^k$이다. $S_i$와 $T$는 앞부분이 같은 $S_{i-1}$이고, 앞부분이 $h$일 때 마지막 기록의 거리는 (2)에 의해 $\eta^k$ 이하이므로 거리 (6)에 의해 $\operatorname{sd}(S_i, T) \le \eta^k$이다. 삼각부등식으로 결론이 나온다.

**(4)** 동전 $\tau = (e', \psi)$를 $\{0, 1\} \times S_n$에서 균등하게 뽑고 $H = \psi(G_{e'})$으로 두어 $(H, e', \psi)$를 낸다. 이것이 정직한 기록과 같은 분포임을 보인다. 증거가 $\varphi$라 하자. 정직한 기록에서 도전은 균등하고, 도전이 $1$이면 답은 $\pi$, $0$이면 답은 $\pi \circ \varphi$이다. [[one-time-pad|일회용 암호표]]의 (1)에 의해 어느 경우에나 답은 $S_n$에서 균등하므로, 도전과 답의 쌍은 $\{0, 1\} \times S_n$에서 균등하다. 또 답은 언제나 받아들여지므로 첫말은 답을 $\psi$, 도전을 $e$라 할 때 $\psi(G_e)$이다. 따라서 두 분포가 같다.

회로의 크기를 센다. $G_{e'}$의 $(k, l)$ 글자는 $G_0$, $G_1$의 글자 $p$, $q$에서 $(\neg e' \wedge p) \vee (e' \wedge q)$로 나오고, $\neg e'$은 한 번만 만들면 되므로 모두 $3n^2 + 1$개이다. 치환을 적은 단어의 $(i, k)$ 글자를 $m_{ik}$라 하면 $H$의 $(i, j)$ 글자는, $\psi(k) = i$, $\psi(l) = j$이고 $\{k, l\}$이 $G_{e'}$의 변인 $k$, $l$이 있을 때 $1$이다. 곧 $n^2$개의 쌍 $(k, l)$에 걸친 $m_{ik} \wedge m_{jl} \wedge (G_{e'})_{kl}$의 OR 이다. 자리마다 $2n^2 + (n^2 - 1)$개이므로 모두 $3n^4 - n^2$개이다. 그래서 $g_0 = 3n^4 + 2n^2 + 1$이다. $\ell = 1$이고 (1)의 증명에서 $C_2$의 크기는 $6\ell - 1 = 5$이므로 모사기의 크기는 $3n^4 + 2n^2 + 6$이고, $n \ge 1$이므로 이것은 $11n^4$ 이하이다.
:::

## 예시와 반례

:::example[도전을 첫말에서 계산하는 검증자]
그래프 동형의 규약에서 검증자가 "$H$에 변 $\{1, 2\}$가 있으면 $0$, 없으면 $1$"을 도전으로 보낸다고 합시다. 도전은 고르지도 않고 첫말과 독립이지도 않습니다. 그래도 모사기는 $(e', \psi)$를 뽑고 $H = \psi(G_{e'})$을 이 규칙에 넣어 $e'$과 같은지 볼 뿐입니다. 두 그래프가 동형이면 $H$와 $e'$이 독립이므로 꼭 절반이 남습니다.
:::

:::example[스무 번의 대화]
$\eta = \tfrac{1}{2}$인 규약을 $t = 20$번 차례로 하고 모사기를 매번 $k = 60$번까지 돌리면 통계적 거리는 $20 \cdot 2^{-60} < 2^{-55}$입니다. 모사기는 많아야 $1200$번 돌고, 그만큼 검증자의 전략을 부릅니다.
:::

:::counterexample[증거를 그대로 보내는 규약]
첫말로 동형사상 $\varphi$를 보내는 규약은 크기를 얼마로 잡아도 완전 영지식이 아닙니다. $G_0$과 $G_1$이 꼭짓점이 둘이고 변이 없는 그래프이면 두 치환이 모두 증거입니다. 증거가 무엇이냐에 따라 기록의 분포가 달라지는데, 모사기는 $x$와 $v$만 알므로 한 분포가 두 분포와 같을 수 없습니다.
:::

:::counterexample[나란히 할 때 커지는 중단 확률]
규약 $t$개를 나란히 하면 도전이 $2^t$개이므로 (1)이 주는 중단 확률은 $1 - 2^{-t}$입니다. $t = 100$이면 모사기를 $2^{100}$번쯤 돌려야 한 번 남습니다. (3)은 차례로 하는 경우에만 쓸 수 있습니다. 나란히 하는 규약이 영지식이 아니라는 뜻은 아니고, 이 모사기로는 보일 수 없다는 뜻입니다.
:::

## 확인 질문

:::check[완전 영지식인 규약에서 같은 입력 $x$에 증거가 둘 있으면 검증자는 증명자가 어느 증거를 쓰는지 알아낼 수 있나요?]
알아낼 수 없습니다. 모사기의 분포는 $w$와 관계가 없고, 중단하지 않았을 때의 분포가 두 증거 어느 쪽의 기록의 분포와도 같습니다. 그래서 두 기록의 분포가 서로 같습니다.
:::

:::check[검증자가 받은 기록 $(a, e, z)$를 다른 사람에게 보여 주면 그 사람도 $x$에 증거가 있다고 믿어야 하나요?]
그럴 까닭이 없습니다. (1)의 모사기가 만드는 기록은 증거를 모르는 사람도 만들 수 있고 진짜와 분포가 같습니다. 믿음은 기록이 아니라, 도전을 첫말 뒤에 스스로 뽑았다는 사실에서 나옵니다.
:::
