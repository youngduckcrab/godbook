---
title: 일부 레지스터의 측정
title_en: Measuring One Part of a Joint Register
aliases: [partial measurement, 부분 측정, 한쪽 레지스터의 측정, 주변분포와 부분 측정, no-signaling, measuring a subsystem]
kind: definition
field: quantum-theory
msc: ["81P15", "81P68"]
level: undergrad
summary: "합친 레지스터에서 한쪽만 재는 것을 사영과 항등사상의 텐서곱으로 이루어진 사영 측정으로 정의한다. 양쪽을 재는 순서가 상관없다는 것, 한쪽에서 한 일이 다른 쪽의 결과의 분포를 바꾸지 않는다는 것, 다른 쪽이 정규직교 족으로 나뉘어 있으면 확률이 조각마다의 합이라는 것을 증명한다."
requires: [quantum-register, rank-one-operators, quantum-state-vector, projective-measurement, joint-register, joint-distribution, independent-random-variables, discrete-probability-space, unitary-map, sum-over-a-finite-set-in-an-abelian-group]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 2, Partial measurements, pp.49–52; Partial measurements for three or more systems, pp.53–56; Lesson 3, Projective measurements, p.82; Lesson 9, Reduced states and the partial trace, pp.279–280"
    checked: original
    note: "출처는 벡터를 첫째 자리의 기준 기저로 나누어 한쪽을 잰 확률과 측정 뒤의 상태를 정한다. (1)의 (ii)에서 기준 기저를 쓴 경우이다. p.50 은 한쪽의 결과의 확률이 다른 쪽을 쟀는지에 달려 있지 않아야 한다고 적는다. (2)의 (iii)과 이어진다. p.82 는 한 시스템의 사영 측정을 항등행렬과의 텐서곱으로 쓴다. 이 항목은 (3)의 (ii)를 두 쪽을 함께 잰 확률의 합으로, (4)의 (i)을 내적을 두 자리에서 펼쳐 증명한다. pp.51–52 는 두 큐비트의 상태를 첫째 자리나 둘째 자리에 따라 나누어 한쪽을 잰 확률과 상태를 구한다. 예시 '두 큐비트에서 첫째만 재기'와 같은 방법이다. pp.53–56 은 셋 이상의 시스템을 재는 것과 재지 않는 것의 두 무리로 나누어 둘인 경우로 돌린다. pp.279–280 은 벨 상태에서 한쪽을 쟀는지가 다른 쪽의 상태에 영향을 주지 않는다고 설명한다. (3)의 (ii)와 이어진다."
  - ref: de-wolf-quantum-computing
    loc: "1.2.2절 Observables, p.5; 1.3절 Qubits and quantum memory, p.8; 17.1절 Quantum non-locality, p.145; 17장 연습문제 2, p.151"
    checked: original
    note: "p.5 는 두 부분으로 된 상태의 첫째 부분에 대한 관측량을 항등행렬과의 텐서곱으로 적는다. 이 항목은 사영 측정에서 같은 꼴을 쓴다. p.8 은 첫째 큐비트나 앞의 n 큐비트만 재는 것을 사영과 항등행렬의 텐서곱으로 적고 확률과 측정 뒤의 상태를 예로 보인다. (1)의 (ii)에 해당한다. p.145 는 한쪽이 쟀는지에 따라 다른 쪽에서 보이는 차이가 없다고 적는다. (3)의 (ii)와 이어진다. 17장 연습문제 2 는 EPR 쌍의 두 큐비트를 모두 X 로 잴 때 한쪽의 결과가 고르고 두 결과가 늘 같음을 보이라고 한다. 둘째 확인 질문은 같은 발상을 부호가 다른 상태벡터에 쓴 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, $\mathsf{I}$, 정규직교 족은 [[quantum-register|레지스터와 상태공간]]의 것이고, $uv^*$와 직교사영은 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터와 $m_\psi$는 [[quantum-state-vector|상태벡터와 전역 위상]], 사영 측정, 결과의 확률 $p_\psi(a)$, 측정 뒤 상태벡터는 [[projective-measurement|사영 측정]], 합친 레지스터와 $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]]의 것이다. 유니터리 사상은 [[unitary-map|유니터리 사상]]의 것이고, 주변분포는 [[joint-distribution|결합분포와 주변분포]], 두 함수의 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. $X$, $Y$, $X'$, $Y'$은 레지스터이다.

**한쪽만 재기.** $(P_a)_{a \in A}$가 $X$의 사영 측정이고 $(Q_b)_{b \in B}$가 $Y$의 사영 측정이라 하자. 아래 (1)의 (i)에 의해 $(P_a \otimes \mathsf{I}_Y)_{a \in A}$와 $(\mathsf{I}_X \otimes Q_b)_{b \in B}$는 $X \times Y$의 사영 측정이다. $X \times Y$의 상태벡터 $\psi$를 앞의 것으로 재는 것을 $\psi$에서 **$X$를 $(P_a)_{a \in A}$로 잰다**고 하고, 뒤의 것으로 재는 것을 **$Y$를 $(Q_b)_{b \in B}$로 잰다**고 한다. $(P_a)_{a \in A} = (e_xe_x^*)_{x \in X}$이면 $X$를 기준 측정으로 잰다고 한다. 이때 결과의 확률을 각각
$$
\begin{aligned}
p^X_\psi(a) &= \lVert (P_a \otimes \mathsf{I}_Y)\psi \rVert^2, \\
p^Y_\psi(b) &= \lVert (\mathsf{I}_X \otimes Q_b)\psi \rVert^2
\end{aligned}
$$
으로 쓴다. 셋 이상의 레지스터를 합친 것에서도 재는 레지스터들과 나머지를 두 묶음으로 나누어 같은 말을 쓴다. 재는 레지스터들이 이어져 있지 않으면 합친 레지스터와 텐서곱의 (6)의 (ii)로 자리를 먼저 옮긴다.

다음이 성립한다. 아래에서 $(P_a)_{a \in A}$, $(Q_b)_{b \in B}$는 위와 같고 $\psi$는 $X \times Y$의 상태벡터이다.

1. (한쪽만 재기)
   - (i) $(P_a \otimes \mathsf{I}_Y)_{a \in A}$, $(\mathsf{I}_X \otimes Q_b)_{b \in B}$, $(P_a \otimes Q_b)_{(a, b) \in A \times B}$는 모두 $X \times Y$의 사영 측정이다.
   - (ii) $(b_a)_{a \in A}$가 $\mathbb{C}^X$의 정규직교 기저 족이면 $\psi = \sum_{a \in A} b_a \otimes w_a$인 $w_a \in \mathbb{C}^Y$($a \in A$)가 정확히 한 벌 있고 $w_a(y) = \sum_{x \in X} \overline{b_a(x)}\, \psi(x, y)$이다. $X$를 $(b_a)_{a \in A}$로 재면 결과 $a$의 확률은 $\lVert w_a \rVert^2$이고, 이것이 $0$보다 크면 측정 뒤 상태벡터는 $b_a \otimes \lVert w_a \rVert^{-1}w_a$이다. 특히 $X$를 기준 측정으로 잴 때 $x$의 확률은 $\sum_{y \in Y} |\psi(x, y)|^2$이다.
   - (iii) $\psi = u \otimes v$이고 $u$, $v$가 상태벡터이면 $p^X_\psi(a) = p_u(a)$이다. 이것이 $0$보다 크고 $u_a$가 $u$를 $(P_a)_{a \in A}$로 잴 때 결과 $a$의 측정 뒤 상태벡터이면, $\psi$에서 $X$를 잴 때 결과 $a$의 측정 뒤 상태벡터는 $u_a \otimes v$이다.
2. (양쪽을 재기) $r(a, b) = \lVert (P_a \otimes Q_b)\psi \rVert^2$으로 두자.
   - (i) $(A \times B, r)$은 이산 확률공간이다. $r(a, b)$는 $X$를 먼저 재고 $Y$를 잴 때 결과가 차례로 $a$, $b$일 확률이고, $Y$를 먼저 재고 $X$를 잴 때 결과가 차례로 $b$, $a$일 확률이기도 하다. 곧 $p^X_\psi(a) > 0$이고 $\psi_a$가 $X$를 잰 결과 $a$의 측정 뒤 상태벡터이면 $r(a, b) = p^X_\psi(a)\, p^Y_{\psi_a}(b)$이고, $p^Y_\psi(b) > 0$이고 $\psi^b$가 $Y$를 잰 결과 $b$의 측정 뒤 상태벡터이면 $r(a, b) = p^Y_\psi(b)\, p^X_{\psi^b}(a)$이다.
   - (ii) $r(a, b) > 0$이면 $p^X_\psi(a) > 0$이고 $p^Y_\psi(b) > 0$이며, 어느 순서로 재든 두 번 잰 뒤의 상태벡터는 $\lVert (P_a \otimes Q_b)\psi \rVert^{-1}(P_a \otimes Q_b)\psi$이다.
   - (iii) 모든 $a \in A$에서 $\sum_{b \in B} r(a, b) = p^X_\psi(a)$이고, 모든 $b \in B$에서 $\sum_{a \in A} r(a, b) = p^Y_\psi(b)$이다. 곧 $(A \times B, r)$의 두 좌표 함수의 주변분포는 $X$만 잴 때와 $Y$만 잴 때의 확률이 준다.
   - (iv) $\psi = u \otimes v$이고 $u$, $v$가 상태벡터이면 $r(a, b) = p_u(a)\, p_v(b)$이고 두 좌표 함수는 독립이다.
3. (다른 쪽에서 한 일)
   - (i) $V \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$이 유니터리 사상이면 $(\mathsf{I}_X \otimes V)\psi$는 $X \times Y'$의 상태벡터이고, 모든 $a \in A$에서 $p^X_{(\mathsf{I} \otimes V)\psi}(a) = p^X_\psi(a)$이다.
   - (ii) $Y$를 $(Q_b)_{b \in B}$로 재고 결과를 잊는다고 하자. $B_+ = \{b \in B : p^Y_\psi(b) > 0\}$이고 $b \in B_+$마다 $\psi^b$가 결과 $b$의 측정 뒤 상태벡터이면, 모든 $a \in A$에서
     $$
     \sum_{b \in B_+} p^Y_\psi(b)\, p^X_{\psi^b}(a) = p^X_\psi(a)
     $$
     이다.
   - (iii) 두 레지스터의 자리를 바꾸어도, 곧 $X$에서 유니터리 사상을 쓰거나 재고 $Y$의 확률을 볼 때도 (i)과 (ii)가 성립한다.
4. (다른 쪽이 정규직교 족으로 나뉜 벡터) $K$가 유한집합이고 $(b_k)_{k \in K}$가 $\mathbb{C}^Y$의 정규직교 족이며 $k \in K$마다 $v_k \in \mathbb{C}^X$가 정해져 있다고 하자. $\psi = \sum_{k \in K} v_k \otimes b_k$라 하자. $v_k$들은 서로 직교하지 않아도 된다.
   - (i) $\sum_{k \in K} \lVert v_k \rVert^2 = 1$이고, 모든 $a \in A$에서
     $$
     p^X_\psi(a) = \sum_{k \in K} \lVert P_av_k \rVert^2
     $$
     이다.
   - (ii) $k \in K$마다 $v_k = c_ku_k$이고 $c_k \in \mathbb{C}$이며 $u_k$가 $X$의 상태벡터이면, $\sum_{k \in K} |c_k|^2 = 1$이고 $p^X_\psi(a) = \sum_{k \in K} |c_k|^2\, p_{u_k}(a)$이다.
   - (iii) $\varphi = \sum_{k \in K} c_kb_k$가 $Y$의 상태벡터이고 $u$가 $X$의 상태벡터이며, $W \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X' \times Y})$이 유니터리 사상이고 모든 $k \in K$에서 $W(u \otimes b_k) = w_k \otimes b_k$인 $w_k \in \mathbb{C}^{X'}$이 있다고 하자. 그러면 $w_k$는 $X'$의 상태벡터이고 $W(u \otimes \varphi) = \sum_{k \in K} c_kw_k \otimes b_k$이다. $(P'_a)_{a \in A}$가 $X'$의 사영 측정이면 $W(u \otimes \varphi)$에서 $X'$을 이것으로 잴 때 결과 $a$의 확률은 $\sum_{k \in K} |c_k|^2\, \lVert P'_aw_k \rVert^2$이다.
   - (iv) (좌우를 바꾼 꼴) $(b_k)_{k \in K}$가 $\mathbb{C}^X$의 정규직교 족이고 $v_k \in \mathbb{C}^Y$이며 $\psi = \sum_{k \in K} b_k \otimes v_k$이면, $\sum_{k \in K} \lVert v_k \rVert^2 = 1$이고 모든 $b \in B$에서 $p^Y_\psi(b) = \sum_{k \in K} \lVert Q_bv_k \rVert^2$이다.
:::

:::english
Registers, $\mathsf{I}$, orthonormal families, $uv^*$, orthogonal projections, state vectors, $m_\psi$, projective measurements, $p_\psi(a)$, post-measurement state vectors, joint registers and $\otimes$ are as in the earlier entries. Marginal distributions and independence of two functions are as in the entries on joint distributions and on independent random variables. $X$, $Y$, $X'$, $Y'$ are registers.

**Measuring one part.** Let $(P_a)_{a \in A}$ be a projective measurement of $X$ and $(Q_b)_{b \in B}$ one of $Y$. By (1)(i) below, $(P_a \otimes \mathsf{I}_Y)_{a \in A}$ and $(\mathsf{I}_X \otimes Q_b)_{b \in B}$ are projective measurements of $X \times Y$. Measuring a state vector $\psi$ of $X \times Y$ by the former is called **measuring $X$ by $(P_a)_{a \in A}$** in $\psi$, and by the latter **measuring $Y$ by $(Q_b)_{b \in B}$**. If $(P_a)_{a \in A} = (e_xe_x^*)_{x \in X}$, we say that $X$ is measured in the standard basis. The probabilities of the outcomes are written
$$
\begin{aligned}
p^X_\psi(a) &= \lVert (P_a \otimes \mathsf{I}_Y)\psi \rVert^2, \\
p^Y_\psi(b) &= \lVert (\mathsf{I}_X \otimes Q_b)\psi \rVert^2.
\end{aligned}
$$
For a joint register of three or more registers the same words are used after dividing the registers into two bundles, those measured and the rest. If the measured registers are not consecutive, the places are first moved by (6)(ii) of the entry on joint registers.

The following hold, with $(P_a)_{a \in A}$, $(Q_b)_{b \in B}$ as above and $\psi$ a state vector of $X \times Y$.

1. (Measuring one part)
   - (i) $(P_a \otimes \mathsf{I}_Y)_{a \in A}$, $(\mathsf{I}_X \otimes Q_b)_{b \in B}$ and $(P_a \otimes Q_b)_{(a, b) \in A \times B}$ are projective measurements of $X \times Y$.
   - (ii) If $(b_a)_{a \in A}$ is an orthonormal basis family of $\mathbb{C}^X$, there is exactly one family $w_a \in \mathbb{C}^Y$ ($a \in A$) with $\psi = \sum_{a \in A} b_a \otimes w_a$, namely $w_a(y) = \sum_{x \in X} \overline{b_a(x)}\, \psi(x, y)$. Measuring $X$ in $(b_a)_{a \in A}$ gives the outcome $a$ with probability $\lVert w_a \rVert^2$, and if this is positive, the post-measurement state vector is $b_a \otimes \lVert w_a \rVert^{-1}w_a$. In particular, when $X$ is measured in the standard basis, the probability of $x$ is $\sum_{y \in Y} |\psi(x, y)|^2$.
   - (iii) If $\psi = u \otimes v$ with state vectors $u$, $v$, then $p^X_\psi(a) = p_u(a)$. If this is positive and $u_a$ is the post-measurement state vector of the outcome $a$ when $u$ is measured by $(P_a)_{a \in A}$, then the post-measurement state vector of the outcome $a$ when $X$ is measured in $\psi$ is $u_a \otimes v$.
2. (Measuring both parts) Let $r(a, b) = \lVert (P_a \otimes Q_b)\psi \rVert^2$.
   - (i) $(A \times B, r)$ is a discrete probability space. $r(a, b)$ is the probability that the outcomes are $a$, $b$ in turn when $X$ is measured first and then $Y$, and also the probability that they are $b$, $a$ in turn when $Y$ is measured first and then $X$. That is, if $p^X_\psi(a) > 0$ and $\psi_a$ is the post-measurement state vector of the outcome $a$ of $X$, then $r(a, b) = p^X_\psi(a)\, p^Y_{\psi_a}(b)$; if $p^Y_\psi(b) > 0$ and $\psi^b$ is the post-measurement state vector of the outcome $b$ of $Y$, then $r(a, b) = p^Y_\psi(b)\, p^X_{\psi^b}(a)$.
   - (ii) If $r(a, b) > 0$, then $p^X_\psi(a) > 0$ and $p^Y_\psi(b) > 0$, and in either order the state vector after the two measurements is $\lVert (P_a \otimes Q_b)\psi \rVert^{-1}(P_a \otimes Q_b)\psi$.
   - (iii) $\sum_{b \in B} r(a, b) = p^X_\psi(a)$ for all $a \in A$ and $\sum_{a \in A} r(a, b) = p^Y_\psi(b)$ for all $b \in B$. That is, the marginal distributions of the two coordinate functions of $(A \times B, r)$ are given by the probabilities for measuring $X$ only and $Y$ only.
   - (iv) If $\psi = u \otimes v$ with state vectors $u$, $v$, then $r(a, b) = p_u(a)\, p_v(b)$ and the two coordinate functions are independent.
3. (Actions on the other part)
   - (i) If $V \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$ is unitary, then $(\mathsf{I}_X \otimes V)\psi$ is a state vector of $X \times Y'$ and $p^X_{(\mathsf{I} \otimes V)\psi}(a) = p^X_\psi(a)$ for all $a \in A$.
   - (ii) Suppose $Y$ is measured by $(Q_b)_{b \in B}$ and the outcome is forgotten. Let $B_+ = \{b \in B : p^Y_\psi(b) > 0\}$ and let $\psi^b$ be the post-measurement state vector of the outcome $b$ for $b \in B_+$. Then for all $a \in A$
     $$
     \sum_{b \in B_+} p^Y_\psi(b)\, p^X_{\psi^b}(a) = p^X_\psi(a).
     $$
   - (iii) (i) and (ii) also hold with the two registers exchanged, that is, when a unitary map or a measurement is applied to $X$ and the probabilities for $Y$ are considered.
4. (Vectors split along an orthonormal family of the other part) Let $K$ be a finite set, $(b_k)_{k \in K}$ an orthonormal family of $\mathbb{C}^Y$ and $v_k \in \mathbb{C}^X$ for $k \in K$, and suppose $\psi = \sum_{k \in K} v_k \otimes b_k$. The $v_k$ need not be orthogonal to each other.
   - (i) $\sum_{k \in K} \lVert v_k \rVert^2 = 1$, and for all $a \in A$
     $$
     p^X_\psi(a) = \sum_{k \in K} \lVert P_av_k \rVert^2.
     $$
   - (ii) If $v_k = c_ku_k$ with $c_k \in \mathbb{C}$ and $u_k$ a state vector of $X$ for each $k \in K$, then $\sum_{k \in K} |c_k|^2 = 1$ and $p^X_\psi(a) = \sum_{k \in K} |c_k|^2\, p_{u_k}(a)$.
   - (iii) Let $\varphi = \sum_{k \in K} c_kb_k$ be a state vector of $Y$, $u$ a state vector of $X$, and $W \in L(\mathbb{C}^{X \times Y}, \mathbb{C}^{X' \times Y})$ a unitary map such that for every $k \in K$ there is $w_k \in \mathbb{C}^{X'}$ with $W(u \otimes b_k) = w_k \otimes b_k$. Then each $w_k$ is a state vector of $X'$ and $W(u \otimes \varphi) = \sum_{k \in K} c_kw_k \otimes b_k$. If $(P'_a)_{a \in A}$ is a projective measurement of $X'$, measuring $X'$ by it in $W(u \otimes \varphi)$ gives the outcome $a$ with probability $\sum_{k \in K} |c_k|^2\, \lVert P'_aw_k \rVert^2$.
   - (iv) (The two parts exchanged) If $(b_k)_{k \in K}$ is an orthonormal family of $\mathbb{C}^X$, $v_k \in \mathbb{C}^Y$ and $\psi = \sum_{k \in K} b_k \otimes v_k$, then $\sum_{k \in K} \lVert v_k \rVert^2 = 1$ and $p^Y_\psi(b) = \sum_{k \in K} \lVert Q_bv_k \rVert^2$ for all $b \in B$.
:::

## 직관

두 레지스터를 합친 벡터를 표로 보면, $X$를 기준 측정으로 재는 것은 어느 행인지를 묻는 일입니다. 어떤 행이 나올 확률은 그 행에 적힌 수의 절댓값의 제곱의 합이고, 결과가 나온 뒤에는 그 행만 남기고 길이를 다시 $1$로 맞춥니다. 재지 않은 $Y$의 쪽에는 그 행의 내용이 그대로 남으므로, 행마다 내용이 다르면 $X$의 결과에 따라 $Y$에서 볼 확률도 달라질 수 있습니다.

(3)은 그럼에도 한쪽에서 하는 일이 다른 쪽의 확률을 바꾸지 않는다고 말합니다. $Y$를 잰 결과를 알고 있으면 $X$의 확률을 새로 계산하게 되지만, 결과를 모르는 사람은 여러 경우를 확률대로 섞어야 하고, 섞고 나면 처음의 확률이 그대로 나옵니다. 물리의 말로 하면, 멀리 떨어진 두 사람이 레지스터를 하나씩 가지고 있을 때 한 사람이 자기 것에 무엇을 하든 그것만으로는 다른 사람에게 소식을 전할 수 없습니다.

(4)는 $Y$의 쪽에 서로 직교하는 꼬리표 $b_k$가 달려 있는 경우입니다. 꼬리표가 다른 조각은 $X$에 무엇을 하든 직교한 채로 있으므로 조각끼리 간섭하지 않습니다. 그래서 $X$의 확률은 $|c_k|^2$의 확률로 $k$를 하나 뽑아 $u_k$를 재는 것과 같습니다. 꼬리표를 실제로 읽지 않아도 그렇습니다.

## 증명

:::idea
$(P_a \otimes \mathsf{I})(\mathsf{I} \otimes Q_b) = P_a \otimes Q_b = (\mathsf{I} \otimes Q_b)(P_a \otimes \mathsf{I})$가 (2)와 (3)의 전부이다. (4)는 $b_k$들이 직교하므로 $P_av_k \otimes b_k$들도 서로 직교한다는 것에서 나온다.
:::

:::hint
직교하는 벡터의 합의 노름의 제곱은 노름의 제곱의 합이다. $\langle P_av_k \otimes b_k, P_av_l \otimes b_l \rangle$를 두 내적의 곱으로 쓴다.
:::

:::hint
(3)의 (ii)에서 왼쪽의 각 항은 (2)의 (i)에 의해 $r(a, b)$이다. $p^Y_\psi(b) = 0$인 $b$의 $r(a, b)$는 얼마인가?
:::

:::proof
이 증명에서 합친 레지스터와 텐서곱을 **J**, 사영 측정을 **M**, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]을 **S** 로 줄여 쓴다.

**(1)** (i) $\mathsf{I}_X$, $\mathsf{I}_Y$도 직교사영이므로 J 의 (2)의 (v)에 의해 세 족의 원소는 모두 직교사영이다. J 의 (2)의 (ii)에 의해 $\otimes$는 자리마다 합을 보존하므로 $\sum_{a \in A} P_a \otimes \mathsf{I}_Y = \mathsf{I}_X \otimes \mathsf{I}_Y = \mathsf{I}$이고 둘째 족도 같다. S 의 (9)에 의해 $\sum_{(a, b) \in A \times B} P_a \otimes Q_b = \sum_{a \in A} P_a \otimes \bigl(\sum_{b \in B} Q_b\bigr) = \mathsf{I}$이다. $A$, $B$는 공집합이 아니므로 $A \times B$도 그렇다.

(ii) $w_a$가 아무 벡터들이고 $\chi = \sum_{a \in A} b_a \otimes w_a$이면
$$
\begin{aligned}
\sum_{x \in X} \overline{b_a(x)}\,\chi(x, y) &= \sum_{a' \in A} \langle b_{a'}, b_a \rangle\, w_{a'}(y) \\
&= w_a(y)
\end{aligned}
$$
이므로 $w_a$는 $\chi$가 정한다. 거꾸로 $w_a(y) = \sum_{x \in X} \overline{b_a(x)}\,\psi(x, y)$로 두자. $y$를 고정하고 $x$에서의 값이 $\psi(x, y)$인 벡터를 $v_y \in \mathbb{C}^X$라 하면 $w_a(y) = \langle v_y, b_a \rangle$이고, 레지스터와 상태공간의 (1)의 (iv)에 의해 $\sum_{a \in A} w_a(y)\,b_a(x) = v_y(x) = \psi(x, y)$이다. 곧 $\sum_{a \in A} b_a \otimes w_a = \psi$이다.

J 의 (2)의 (i)에 의해 $(b_ab_a^* \otimes \mathsf{I})\psi = \sum_{a' \in A} \langle b_{a'}, b_a \rangle\, b_a \otimes w_{a'} = b_a \otimes w_a$이고, J 의 (1)의 (iii)에 의해 그 노름은 $\lVert w_a \rVert$이다. 따라서 확률과 측정 뒤 상태벡터가 진술과 같다. 기준 측정이면 $w_x(y) = \psi(x, y)$이다.

(iii) $(P_a \otimes \mathsf{I})(u \otimes v) = P_au \otimes v$이고 그 노름은 $\lVert P_au \rVert\, \lVert v \rVert = \lVert P_au \rVert$이다. 이것이 $0$보다 크면 측정 뒤 상태벡터는 $\lVert P_au \rVert^{-1}P_au \otimes v = u_a \otimes v$이다.

**(2)** J 의 (2)의 (iii)에 의해
$$
\begin{aligned}
P_a \otimes Q_b &= (\mathsf{I} \otimes Q_b)(P_a \otimes \mathsf{I}) \\
&= (P_a \otimes \mathsf{I})(\mathsf{I} \otimes Q_b)
\end{aligned}
$$
이다.

(i) 첫 문장은 (1)의 (i)과 M 의 (2)이다. 나머지는 M 의 (7)을 $X \times Y$의 두 사영 측정 $(P_a \otimes \mathsf{I})_{a \in A}$, $(\mathsf{I} \otimes Q_b)_{b \in B}$에 두 순서로 쓴 것이다.

(ii) $(P_a \otimes \mathsf{I})\psi = 0$이거나 $(\mathsf{I} \otimes Q_b)\psi = 0$이면 위의 식에 의해 $(P_a \otimes Q_b)\psi = 0$이므로 첫 주장이 나온다. $X$를 먼저 재면 $\psi_a$는 $(P_a \otimes \mathsf{I})\psi$의 양수배이므로 $(\mathsf{I} \otimes Q_b)\psi_a$는 $(P_a \otimes Q_b)\psi$의 양수배이다. 양수배만 다른 $0$이 아닌 두 벡터를 정규화하면 같은 벡터이다. $Y$를 먼저 재도 같다.

(iii) M 의 (1)의 마지막 식을 사영 측정 $(\mathsf{I} \otimes Q_b)_{b \in B}$, $E = B$와 벡터 $(P_a \otimes \mathsf{I})\psi$에 쓰면 $\sum_{b \in B} r(a, b) = \lVert (P_a \otimes \mathsf{I})\psi \rVert^2$이다. 둘째 식도 같다. $(A \times B, r)$에서 첫째 좌표가 $a$일 확률은 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 $\sum_{b \in B} r(a, b)$이다.

(iv) $(P_a \otimes Q_b)(u \otimes v) = P_au \otimes Q_bv$의 노름의 제곱은 $p_u(a)\,p_v(b)$이다. (iii)과 (1)의 (iii)에 의해 첫째 좌표가 $a$일 확률은 $p_u(a)$이고, 같은 까닭으로 둘째 좌표가 $b$일 확률은 $\sum_{a \in A} p_u(a)\,p_v(b) = p_v(b)$이므로 두 좌표 함수는 독립이다.

**(3)** (i) $\mathsf{I}_X \otimes V$는 J 의 (2)의 (v)에 의해 유니터리 사상이므로 노름을 보존한다. 따라서 $(\mathsf{I}_X \otimes V)\psi$는 상태벡터이고, J 의 (2)의 (iii)에 의해 $(P_a \otimes \mathsf{I}_{Y'})(\mathsf{I}_X \otimes V)\psi = (\mathsf{I}_X \otimes V)(P_a \otimes \mathsf{I}_Y)\psi$이므로 양쪽의 노름을 견주면 된다.

(ii) $b \in B_+$이면 (2)의 (i)에 의해 $p^Y_\psi(b)\,p^X_{\psi^b}(a) = r(a, b)$이다. $b \notin B_+$이면 (2)의 (ii)에 의해 $r(a, b) = 0$이다. 그러므로 왼쪽은 $\sum_{b \in B} r(a, b)$이고, (2)의 (iii)에 의해 $p^X_\psi(a)$이다.

(iii) (2)는 두 레지스터에 대하여 대칭이므로 (ii)의 증명을 그대로 쓴다. (i)도 $(\mathsf{I} \otimes Q_b)(V \otimes \mathsf{I}) = (V \otimes \mathsf{I})(\mathsf{I} \otimes Q_b)$로 같은 방법으로 증명한다.

**(4)** (i) $T \in L(\mathbb{C}^X, \mathbb{C}^X)$라 하자. J 의 (2)의 (i)에 의해 $(T \otimes \mathsf{I})\psi = \sum_{k \in K} Tv_k \otimes b_k$이다. 내적을 두 자리에서 합으로 펼치고 J 의 (1)의 (iii)을 쓰면
$$
\begin{aligned}
&\lVert (T \otimes \mathsf{I})\psi \rVert^2 \\
&\quad = \sum_{k \in K} \sum_{l \in K} \langle Tv_k, Tv_l \rangle\, \langle b_k, b_l \rangle \\
&\quad = \sum_{k \in K} \lVert Tv_k \rVert^2
\end{aligned}
$$
이다. 마지막 등호는 $k \ne l$이면 $\langle b_k, b_l \rangle = 0$이고 $k = l$이면 $1$이기 때문이다. $T = \mathsf{I}$로 두면 첫 식, $T = P_a$로 두면 둘째 식이다.

(ii) $\lVert v_k \rVert^2 = |c_k|^2$이고 $\lVert P_av_k \rVert^2 = |c_k|^2\, \lVert P_au_k \rVert^2 = |c_k|^2\, p_{u_k}(a)$이다.

(iii) $\lVert w_k \rVert = \lVert w_k \otimes b_k \rVert = \lVert W(u \otimes b_k) \rVert = \lVert u \rVert\,\lVert b_k \rVert = 1$이다. $u \otimes \varphi = \sum_{k \in K} c_k(u \otimes b_k)$이므로 $W$의 선형성에서 둘째 식이 나온다. $u \otimes \varphi$는 상태벡터이고 $W$는 유니터리 사상이므로 $W(u \otimes \varphi)$는 $X' \times Y$의 상태벡터이다. (ii)를 $X'$, $v_k = c_kw_k$와 $(P'_a)_{a \in A}$에 쓴다.

(iv) $\lVert (\mathsf{I} \otimes T)\psi \rVert^2 = \sum_{k, l} \langle b_k, b_l \rangle\, \langle Tv_k, Tv_l \rangle = \sum_{k \in K} \lVert Tv_k \rVert^2$이 (i)과 같은 계산으로 나오고, $T = \mathsf{I}$와 $T = Q_b$로 둔다.
:::

## 예시와 반례

:::example[두 큐비트에서 첫째만 재기]
$\psi = \tfrac{1}{\sqrt{6}}(e_{00} + e_{01} + 2e_{10})$이라 합시다. 첫째 자리에 따라 나누면
$$
\psi = e_0 \otimes \tfrac{1}{\sqrt{6}}(e_0 + e_1) + e_1 \otimes \tfrac{2}{\sqrt{6}}e_0
$$
입니다. 첫째 큐비트를 기준 측정으로 재면 결과 $0$의 확률은 $\tfrac{1}{3}$이고 측정 뒤 상태벡터는 $e_0 \otimes \tfrac{1}{\sqrt{2}}(e_0 + e_1)$입니다. 결과 $1$의 확률은 $\tfrac{2}{3}$이고 측정 뒤 상태벡터는 $e_1 \otimes e_0$입니다. 결과 $1$이 나왔다면 둘째 큐비트의 기준 측정에서 $1$은 나올 수 없습니다.
:::

:::example[둘째를 먼저 재고 결과를 잊기]
같은 $\psi$에서 둘째 큐비트를 먼저 기준 측정으로 재면 결과 $0$의 확률은 $\tfrac{5}{6}$이고 측정 뒤 상태벡터는 $\tfrac{1}{\sqrt{5}}(e_0 + 2e_1) \otimes e_0$입니다. 결과 $1$의 확률은 $\tfrac{1}{6}$이고 측정 뒤 상태벡터는 $e_0 \otimes e_1$입니다. 이어서 첫째 큐비트를 재어 $0$이 나올 확률은 앞의 경우에 $\tfrac{1}{5}$, 뒤의 경우에 $1$입니다. 둘째의 결과를 모르면
$$
\tfrac{5}{6} \cdot \tfrac{1}{5} + \tfrac{1}{6} \cdot 1 = \tfrac{1}{3}
$$
이고, 둘째를 재지 않았을 때와 같습니다.
:::

:::counterexample[꼬리표가 직교하지 않으면 조각마다의 합이 아님]
큐비트에서 $b_1 = e_0$, $b_2 = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$이라 합시다. 둘은 단위벡터이지만 직교하지 않습니다. $v_1 = -e_0$, $v_2 = \sqrt{2}\,e_0$이면 $v_1 \otimes b_1 + v_2 \otimes b_2 = e_0 \otimes e_1$은 상태벡터입니다. 첫째 큐비트의 기준 측정에서 $0$의 확률은 $1$이지만, 조각마다 더하면 $\lVert v_1 \rVert^2 + \lVert v_2 \rVert^2 = 1 + 2 = 3$입니다. 서로 다른 조각의 내적이 $0$이 아니어서 그 몫이 빠진 것입니다.
:::

:::counterexample[두 자리에 함께 쓴 유니터리 사상은 첫째의 확률을 바꿀 수 있음]
두 큐비트의 전단사 $\theta(x, y) = (x + y, y)$가 주는 유니터리 사상 $U_\theta$는 $e_0 \otimes e_1$을 $e_1 \otimes e_1$로 보냅니다. 첫째 큐비트의 기준 측정에서 $0$의 확률은 쓰기 전에 $1$이고 쓴 뒤에 $0$입니다. (3)의 (i)은 $\mathsf{I} \otimes V$ 꼴의 유니터리 사상에 관한 것이고, $U_\theta$는 그 꼴이 아닙니다.
:::

## 확인 질문

:::check[(4)에서 $K$의 원소가 하나뿐이면 무엇을 말할까요?]
$\psi = v \otimes b$이고 $b$는 단위벡터이므로 $v$는 상태벡터이고, $p^X_\psi(a) = \lVert P_av \rVert^2$입니다. 곧 텐서곱으로 쓰인 상태벡터에서 $X$를 재는 확률이 $v$만 재는 확률과 같다는 (1)의 (iii)입니다.
:::

:::check[$\psi = \tfrac{1}{\sqrt{2}}(e_{00} - e_{11})$에서 두 큐비트를 모두 $b_0 = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$, $b_1 = \tfrac{1}{\sqrt{2}}(e_0 - e_1)$로 재면 두 결과가 같을 확률은 얼마일까요?]
$0$입니다. $b_0 \otimes b_1 + b_1 \otimes b_0 = e_{00} - e_{11}$이므로 $\psi = \tfrac{1}{\sqrt{2}}(b_0 \otimes b_1 + b_1 \otimes b_0)$입니다. 따라서 $r(0, 0) = r(1, 1) = 0$이고 $r(0, 1) = r(1, 0) = \tfrac{1}{2}$입니다. 한쪽의 결과만 보면 $0$과 $1$의 확률이 $\tfrac{1}{2}$씩이지만, 한쪽의 결과를 알면 다른 쪽의 결과가 정해집니다. 기준 측정으로 두 큐비트를 재면 반대로 두 결과가 언제나 같습니다.
:::
