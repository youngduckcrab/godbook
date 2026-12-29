---
title: 상태벡터의 구별
title_en: Distinguishing State Vectors
aliases: [distinguishing quantum states, 직교하지 않는 상태벡터의 구별 불가능, 측정 확률의 차이, state discrimination]
kind: theorem
field: quantum-theory
msc: ["81P15", "81P68"]
level: undergrad
summary: "두 상태벡터를 같은 사영 측정으로 잴 때 어떤 사건의 확률의 차이도 두 벡터의 거리보다 크지 않다는 것을 증명한다. 상태벡터들을 확률 1 로 구별하는 사영 측정이 있는 것은 정확히 그 상태벡터들이 서로 직교할 때라는 것도 보인다."
requires: [quantum-register, rank-one-operators, quantum-state-vector, projective-measurement, norm-in-complex-inner-product-space, complex-inner-product-space, complex-self-adjoint-map, unitary-map, complex-cauchy-schwarz-inequality, modulus-of-complex-number, sum-over-a-finite-set]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 3, Non-orthogonal states cannot be perfectly discriminated, pp.89–92"
    checked: original
    note: "출처는 작업 공간을 붙인 회로가 두 상태를 오류 없이 구별하면 두 상태가 직교한다는 것을 유니터리 행렬의 계산으로 증명하고, p.92 에서 거꾸로 직교하는 두 상태를 |ϕ⟩⟨ϕ| 와 그 나머지로 재어 구별한다. (3)에서 '특히'로 시작하는 문장과 이어지는 내용이다. 이 항목은 사영 측정에서 바로 증명한다. p.92 의 끝에는 서로 직교하는 상태들의 모임도 구별할 수 있다고 적혀 있다. (3)의 첫 문장의 한 방향이다."
  - ref: de-wolf-quantum-computing
    loc: "1.2.2절 POVM measurement, p.6; 4장 연습문제 3, p.35; 11장 각주 7, p.93; 16장 연습문제 2 (a), p.141"
    checked: original
    note: "4장 연습문제 3 은 진폭이 실수인 두 상태를 기준 측정할 때 분포의 전체 변동 거리가 두 벡터의 거리 이하임을 보이라고 한다. (2)의 기준 측정의 경우이다. 이 항목은 복소수 값과 모든 사영 측정에서 증명하고, 직교사영 하나의 어림에서 모든 사건의 어림을 얻는다. 16장 연습문제 2 (a)는 직교하지 않는 두 상태를 완전히 구별하는 결과가 둘인 사영 측정이 없음을 보이라고 한다. (3)에서 '특히'로 시작하는 문장의 한 방향이다. 4장 연습문제 3 은 전체 변동 거리가 사건마다의 확률의 차이 가운데 가장 큰 것과 같다고도 적는다. (2)와 이어진다. 11장 각주 7 은 어떤 측정의 받아들일 확률이 한 상태에서 1/3 이하이고 다른 상태에서 2/3 이상이면 두 상태의 거리가 1/3 이상이라고 계산한다. 둘째 확인 질문과 같은 계산이다. p.6 은 |0⟩ 과 |+⟩ 가 직교하지 않아 완전히 구별하는 측정이 없다고 적는다. 반례 '둘씩 다르지만 한꺼번에 구별할 수 없는 상태벡터'가 이 두 벡터를 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간, 정규직교 족은 [[quantum-register|레지스터와 상태공간]]의 것이고, 직교사영은 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터와 전역 위상은 [[quantum-state-vector|상태벡터와 전역 위상]], 사영 측정, $P_E$, 결과의 확률 $p_\psi$는 [[projective-measurement|사영 측정]]의 것이며, 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. $X$는 레지스터이고 $u$, $v$는 $X$의 상태벡터이다.

1. (직교사영 하나) $\operatorname{Re} \langle u - v, u + v \rangle = 0$이다. $P$가 $\mathbb{C}^X$의 직교사영이면
   $$
   \begin{aligned}
   &\bigl| \lVert Pu \rVert^2 - \lVert Pv \rVert^2 \bigr| \\
   &\quad \le \tfrac{1}{2} \lVert u - v \rVert\, \lVert u + v \rVert \\
   &\quad \le \lVert u - v \rVert
   \end{aligned}
   $$
   이다. 더 나아가 $\bigl| \lVert Pu \rVert^2 - \lVert Pv \rVert^2 \bigr| \le \sqrt{1 - |\langle u, v \rangle|^2}$이다.
2. (측정의 모든 사건) $(P_a)_{a \in A}$가 $X$의 사영 측정이면, 모든 사건 $E \subseteq A$에서 $u$를 잴 때의 확률과 $v$를 잴 때의 확률의 차이는
   $$
   \bigl| \lVert P_Eu \rVert^2 - \lVert P_Ev \rVert^2 \bigr| \le \lVert u - v \rVert
   $$
   이고, (1)의 다른 두 어림도 $P = P_E$로 두어 성립한다. 사건마다의 차이 가운데 가장 큰 것은 $\tfrac{1}{2} \sum_{a \in A} |p_u(a) - p_v(a)|$이고, 따라서
   $$
   \sum_{a \in A} |p_u(a) - p_v(a)| \le 2 \lVert u - v \rVert
   $$
   이다.
3. (확률 $1$로 구별하기) $A$가 공집합이 아닌 유한집합이고 $(v_a)_{a \in A}$가 $X$의 상태벡터의 족이라 하자. 모든 $a \in A$에서 $\lVert P_av_a \rVert^2 = 1$인 $X$의 사영 측정 $(P_a)_{a \in A}$가 있는 것은 정확히 $(v_a)_{a \in A}$가 정규직교 족일 때이다. 특히 $P + Q = \mathsf{I}$, $\lVert Pu \rVert = 1$, $\lVert Qv \rVert = 1$인 직교사영 $P$, $Q$가 있는 것은 정확히 $\langle u, v \rangle = 0$일 때이다.
:::

:::english
Registers, state spaces and orthonormal families are as in the entry on registers and state spaces; orthogonal projections, state vectors, global phase, projective measurements, $P_E$ and $p_\psi$ are as in the preceding entries. $X$ is a register and $u$, $v$ are state vectors of $X$.

1. (One orthogonal projection) $\operatorname{Re} \langle u - v, u + v \rangle = 0$. If $P$ is an orthogonal projection on $\mathbb{C}^X$, then $\bigl| \lVert Pu \rVert^2 - \lVert Pv \rVert^2 \bigr| \le \tfrac{1}{2} \lVert u - v \rVert\, \lVert u + v \rVert \le \lVert u - v \rVert$. Moreover $\bigl| \lVert Pu \rVert^2 - \lVert Pv \rVert^2 \bigr| \le \sqrt{1 - |\langle u, v \rangle|^2}$.
2. (All events of a measurement) If $(P_a)_{a \in A}$ is a projective measurement of $X$, then for every event $E \subseteq A$ the probabilities when measuring $u$ and when measuring $v$ satisfy $\bigl| \lVert P_Eu \rVert^2 - \lVert P_Ev \rVert^2 \bigr| \le \lVert u - v \rVert$, and the other two bounds of (1) also hold with $P = P_E$. The largest of these differences over all events is $\tfrac{1}{2} \sum_{a \in A} |p_u(a) - p_v(a)|$, and hence $\sum_{a \in A} |p_u(a) - p_v(a)| \le 2 \lVert u - v \rVert$.
3. (Distinguishing with probability $1$) Let $A$ be a nonempty finite set and $(v_a)_{a \in A}$ a family of state vectors of $X$. There is a projective measurement $(P_a)_{a \in A}$ of $X$ with $\lVert P_av_a \rVert^2 = 1$ for all $a \in A$ exactly when $(v_a)_{a \in A}$ is an orthonormal family. In particular, there are orthogonal projections $P$, $Q$ with $P + Q = \mathsf{I}$, $\lVert Pu \rVert = 1$ and $\lVert Qv \rVert = 1$ exactly when $\langle u, v \rangle = 0$.
:::

## 직관

상태벡터를 조금 바꾸면 측정의 확률은 얼마나 바뀔까요? (1)과 (2)는 바뀐 거리보다 많이 바뀌지 않는다고 말합니다. 어떤 측정을 쓰든, 결과를 어떻게 묶어 사건을 만들든 마찬가지입니다. 그래서 계산의 마지막 상태벡터가 바라던 것과 거리 $\varepsilon$ 안에 있으면, 바라던 결과가 나올 확률도 $\varepsilon$ 안에서만 어긋납니다. 거꾸로 두 상태벡터에서 어떤 사건의 확률이 크게 다르다면 두 벡터는 그만큼 떨어져 있어야 합니다.

두 벡터의 길이가 같다는 것이 중요합니다. 길이가 같은 두 벡터의 차 $u - v$와 합 $u + v$는 내적의 실수부가 $0$입니다. 마름모의 두 대각선이 수직인 것과 같습니다. 이 덕분에 $P$를 $P - \tfrac{1}{2}\mathsf{I}$로 바꾸어도 값이 같고, $2P - \mathsf{I}$는 길이를 보존하므로 $\tfrac{1}{2}$이 나옵니다.

(3)은 확실한 구별의 조건입니다. 직교하지 않는 두 상태벡터 가운데 하나를 받았을 때, 어떤 사영 측정으로도 어느 것인지를 언제나 맞힐 수는 없습니다.

## 증명

:::idea
$\lVert Pu \rVert^2 - \lVert Pv \rVert^2$은 $\langle P(u - v), u + v \rangle$의 실수부이다. $\operatorname{Re} \langle u - v, u + v \rangle = 0$이므로 $P$를 $\tfrac{1}{2}(2P - \mathsf{I})$로 바꿀 수 있고, 유니터리 사상 $2P - \mathsf{I}$와 코시–슈바르츠 부등식으로 끝난다. (3)은 $P_av_a = v_a$로 고쳐 쓴다.
:::

:::hint
$\langle P(u - v), u + v \rangle$를 펼치고, 실수부가 아닌 부분이 무엇인지 본다.
:::

:::hint
두 분포의 차 $p_u(a) - p_v(a)$를 모두 더하면 $0$이다. 차가 $0$ 이상인 결과만 모은 사건을 생각한다.
:::

:::proof
**(1)** $P$가 직교사영이라 하자. $P$는 자기수반이므로 $\langle Pu, v \rangle = \langle u, Pv \rangle = \overline{\langle Pv, u \rangle}$이고, 따라서 $\langle Pu, v \rangle - \langle Pv, u \rangle$의 실수부는 $0$이다. 두 벡터가 정하는 작용소와 직교사영의 (5)의 (iv)를 써서
$$
\begin{aligned}
&\operatorname{Re} \langle P(u - v), u + v \rangle \\
&\quad = \langle Pu, u \rangle - \langle Pv, v \rangle \\
&\qquad + \operatorname{Re}\bigl(\langle Pu, v \rangle - \langle Pv, u \rangle\bigr) \\
&\quad = \lVert Pu \rVert^2 - \lVert Pv \rVert^2
\end{aligned}
$$
를 얻는다. $P = \mathsf{I}$로 두면 $\operatorname{Re} \langle u - v, u + v \rangle = \lVert u \rVert^2 - \lVert v \rVert^2 = 0$이다. 이 식의 절반을 빼면
$$
\begin{aligned}
&\lVert Pu \rVert^2 - \lVert Pv \rVert^2 \\
&\quad = \tfrac{1}{2} \operatorname{Re} \langle (2P - \mathsf{I})(u - v), u + v \rangle
\end{aligned}
$$
이다. $2P - \mathsf{I}$는 자기수반이고([[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]]의 (6)) $(2P - \mathsf{I})(2P - \mathsf{I}) = 4P - 4P + \mathsf{I} = \mathsf{I}$이므로, [[unitary-map|유니터리 사상]]의 (5)와 (1)에 의해 노름을 보존한다. [[complex-cauchy-schwarz-inequality|복소 내적공간의 코시–슈바르츠 부등식]]의 (2)에 의해 첫 부등식이 나온다. $\lVert u + v \rVert^2 + \lVert u - v \rVert^2 = 4$([[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 (7))이므로 $\lVert u + v \rVert \le 2$이고 둘째 부등식이 나온다.

끝으로 $r = \operatorname{Re} \langle u, v \rangle$라 하면 복소 내적공간의 노름의 (5)에 의해 $\lVert u - v \rVert^2 \lVert u + v \rVert^2 = (2 - 2r)(2 + 2r) = 4(1 - r^2)$이므로
$$
\bigl| \lVert Pu \rVert^2 - \lVert Pv \rVert^2 \bigr| \le \sqrt{1 - r^2}
$$
이다. $z = \langle u, v \rangle$라 하고 $z \ne 0$이면 $c = |z|^{-1}z$, $z = 0$이면 $c = 1$로 두자. $|c| = 1$이므로 $cv$는 상태벡터이고, [[complex-inner-product-space|복소 내적공간]]의 내적은 둘째 자리에서 켤레가 나오므로 $\langle u, cv \rangle = \overline{c}\,z = |z|$이다. $\lVert P(cv) \rVert = \lVert Pv \rVert$이므로 $v$ 대신 $cv$에 위의 식을 쓰면 $r = |z|$가 되어 마지막 부등식을 얻는다.

**(2)** 사영 측정의 (1)과 (2)에 의해 $P_E$는 직교사영이고 사건 $E$의 확률은 $\lVert P_Eu \rVert^2$, $\lVert P_Ev \rVert^2$이다. 그러므로 어림은 모두 (1)이다. $d(a) = p_u(a) - p_v(a)$라 하고 $D = \{a \in A : d(a) \ge 0\}$이라 하자. 두 확률의 합이 모두 $1$이므로 $\sum_{a \in A} d(a) = 0$이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해 $s = \sum_{a \in D} d(a) = -\sum_{a \in A - D} d(a)$이다. 따라서 $\sum_{a \in A} |d(a)| = 2s$이다. 사건 $E$에서 $\sum_{a \in E} d(a)$는 $0$ 이상인 항만 남긴 합 이하이므로 $s$ 이하이고, $0$보다 작은 항만 남긴 합 이상이므로 $-s$ 이상이다. 그러므로 사건마다의 차이는 $s$ 이하이고 $E = D$에서 $s$이다. 곧 가장 큰 차이는 $s = \tfrac{1}{2} \sum_{a \in A} |d(a)|$이고, $E = D$에 어림을 쓰면 $s \le \lVert u - v \rVert$이다.

**(3)** 그런 사영 측정이 있다고 하자. $\lVert P_av_a \rVert = 1 = \lVert v_a \rVert$이므로 두 벡터가 정하는 작용소와 직교사영의 (5)의 (iv)의 등호 조건에 의해 $P_av_a = v_a$이다. $a \ne b$이면 사영 측정의 (1)에 의해 $P_bP_a = o$이므로
$$
\begin{aligned}
\langle v_a, v_b \rangle &= \langle P_av_a, P_bv_b \rangle \\
&= \langle P_bP_av_a, v_b \rangle = 0
\end{aligned}
$$
이다. $v_a$는 모두 단위벡터이므로 $(v_a)_{a \in A}$는 정규직교 족이다.

거꾸로 $(v_a)_{a \in A}$가 정규직교 족이라 하자. $A$의 원소 $a_0$을 하나 잡고, $a \ne a_0$이면 $P_a = v_av_a^*$, 그리고
$$
P_{a_0} = \mathsf{I} - \sum_{a \in A,\, a \ne a_0} v_av_a^*
$$
로 두자. 두 벡터가 정하는 작용소와 직교사영의 (5)의 (ii)와 (v)에 의해 모두 직교사영이고, 합은 $\mathsf{I}$이다. $a \ne a_0$이면 $P_av_a = \langle v_a, v_a \rangle\, v_a = v_a$이고, $a \ne a_0$인 모든 $a$에서 $\langle v_{a_0}, v_a \rangle = 0$이므로 $P_{a_0}v_{a_0} = v_{a_0}$이다. 따라서 모든 $a$에서 $\lVert P_av_a \rVert^2 = 1$이다.

마지막 문장은 $A = \{1, 2\}$, $v_1 = u$, $v_2 = v$로 둔 경우이다. $u$, $v$는 단위벡터이므로 이 족이 정규직교 족인 것은 정확히 $\langle u, v \rangle = 0$일 때이다.
:::

## 예시와 반례

:::example[첫 부등식의 등호가 성립하는 두 상태벡터]
큐비트에서 $u = \tfrac{1}{5}(4e_0 + 3e_1)$, $v = \tfrac{1}{5}(4e_0 - 3e_1)$이라 합시다. $u - v = \tfrac{6}{5}e_1$이고 $u + v = \tfrac{8}{5}e_0$이므로 (1)의 첫 어림은 $\tfrac{1}{2} \cdot \tfrac{6}{5} \cdot \tfrac{8}{5} = \tfrac{24}{25}$입니다. $b = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$이고 $P = bb^*$이면 $\lVert Pu \rVert^2 = \tfrac{49}{50}$, $\lVert Pv \rVert^2 = \tfrac{1}{50}$이어서 차이가 정확히 $\tfrac{24}{25}$입니다. $\langle u, v \rangle = \tfrac{7}{25}$이고 $\sqrt{1 - \tfrac{49}{625}} = \tfrac{24}{25}$이므로 마지막 어림에서도 등호가 성립합니다. 거리 $\lVert u - v \rVert = \tfrac{6}{5}$는 $1$보다 커서 이 경우에는 알려 주는 것이 없습니다.
:::

:::example[전역 위상만 다른 두 상태벡터의 세 어림]
$v = iu$이면 모든 직교사영에서 $\lVert Pu \rVert = \lVert Pv \rVert$입니다. $\operatorname{Re} \langle u, v \rangle = \operatorname{Re}(-i) = 0$이므로 $\lVert u - v \rVert = \lVert u + v \rVert = \sqrt{2}$이고, 세 어림은 차례로 $1$, $\sqrt{2}$, $0$입니다. $|\langle u, v \rangle|$로 적은 어림은 전역 위상의 영향을 받지 않지만 거리로 적은 어림은 그 영향을 받습니다.
:::

:::counterexample[노름이 1이 아닌 두 벡터]
$u = 3e_0$, $v = 2e_0$이고 $P = \mathsf{I}$이면 $\lVert Pu \rVert^2 - \lVert Pv \rVert^2 = 9 - 4 = 5$이지만 $\tfrac{1}{2}\lVert u - v \rVert\,\lVert u + v \rVert = \tfrac{5}{2}$이고 $\lVert u - v \rVert = 1$입니다. (1)의 부등식이 모두 깨집니다. $\operatorname{Re} \langle u - v, u + v \rangle = 5$여서 증명의 첫 단계가 성립하지 않습니다.
:::

:::counterexample[둘씩 다르지만 한꺼번에 구별할 수 없는 상태벡터]
큐비트의 세 상태벡터 $e_0$, $e_1$, $\tfrac{1}{\sqrt{2}}(e_0 + e_1)$은 어느 둘도 전역 위상만 다르지 않습니다. 그러나 $e_0$과 셋째 벡터의 내적은 $\tfrac{1}{\sqrt{2}}$이므로 (3)에 의해 셋을 확률 $1$로 구별하는 사영 측정은 없습니다. 상태벡터가 서로 다르다는 것과 확실하게 구별된다는 것은 다른 조건입니다.
:::

## 확인 질문

:::check[$n$ 큐비트의 상태벡터를 확률 $1$로 구별되게 많아야 몇 개 잡을 수 있을까요?]
$2^n$개입니다. (3)에 의해 그런 상태벡터들은 정규직교 족이고, 정규직교 족의 벡터의 개수는 상태공간의 차원 $2^n$ 이하입니다. $(e_x)_{x \in \mathbb{Z}_2^n}$에서 이 개수가 됩니다.
:::

:::check[어떤 사건의 확률이 $u$에서 $\tfrac{2}{3}$ 이상이고 $v$에서 $\tfrac{1}{3}$ 이하이면 $u$와 $v$의 거리에 대해 무엇을 알 수 있을까요?]
(2)에 의해 $\tfrac{1}{3} \le \lVert u - v \rVert$입니다. 두 벡터가 이보다 가까우면 어떤 사영 측정의 어떤 사건도 확률을 이만큼 갈라놓지 못합니다.
:::
