---
title: Hom 과 Ext¹ 의 여섯 항 완전열
title_en: The Six-Term Exact Sequence of Hom and Ext¹
aliases: [Hom과 Ext¹의 여섯 항 완전열, 퀴버의 표현의 여섯 항 완전열, six-term exact sequence, long exact sequence of Hom and Ext]
kind: theorem
field: ring-theory
msc: ["16G20", "16E30"]
level: undergrad
summary: 짧은 완전열의 Hom을 취하면 오른쪽 끝이 전사가 아닐 수 있는데, 그 모자람을 Ext¹이 이어받아 항이 여섯인 완전열이 된다. 퀴버의 표현에서는 이 열이 Ext¹에서 전사로 끝난다. 가운데의 연결 사상은 확대의 류를 사상으로 옮긴 것이고, 한쪽에서는 부호가 바뀐다.
requires: [field, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, first-extension-space-of-representations, modules-vector-spaces-and-abelian-groups, snake-lemma, dual-space, euler-form-as-hom-minus-ext]
sources:
  - ref: krause-quivers-reflection-functors
    loc: "Appendix A. Exact sequences, Lemma A.1, Lemma A.2, Lemma A.3, p.40, Lemma A.4, p.41"
    checked: original
    note: "Lemma A.1 과 Lemma A.2 는 표현의 열이 한쪽 끝까지 완전한 것이 Hom 을 취한 세 항의 열이 완전한 것과 같다고 적고, Lemma A.3 은 표현의 뱀 보조정리이다. Lemma A.4 는 완전열의 양 끝에서 모든 확대가 갈라지면 가운데에서도 그렇다는 것을 확대를 직접 다루어 보인다. 이 항목은 꼭짓점의 묶음과 화살표의 묶음이 이루는 두 행에 뱀 보조정리를 한 번 써서 여섯 항을 한꺼번에 얻고, 연결 사상의 값을 확대의 류로 계산한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "2.9 Problems, Problem 2.21, p.30"
    checked: original
    note: "대수의 표현의 Ext¹ 을 1-코사이클의 공간을 코바운더리의 공간으로 나눈 것으로 정하고 확대와 잇는 문제이다. 이 항목의 Ext¹ 은 화살표마다의 선형사상의 공간을 나눈 것이다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 무작위 표현의 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]]이다. 고리와 방향 있는 순환이 있어도 된다. 표현, 사상, $\operatorname{Hom}_Q$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 짧은 완전열은 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 것이다. $L_{Q_0}$, $L_{Q_1}$, $d_{V,W}$, $\operatorname{Ext}^1_Q$, $[g]$, $u^*$, $\psi_*$, 확대 $\xi$와 그 류 $[\xi]$는 [[first-extension-space-of-representations|퀴버의 표현의 확대와 Ext¹]]의 것이다. $F$ 위의 벡터공간과 선형사상의 열이 완전하다는 것은, 이어진 두 사상마다 앞 사상의 상이 뒤 사상의 핵과 같다는 뜻이다. 아래의 표현은 모두 유한차원이다.

사상 $\psi : W \to W''$이 주는, $f$를 $\psi \circ f$로 보내는 선형사상 $\operatorname{Hom}_Q(V, W) \to \operatorname{Hom}_Q(V, W'')$도 $\psi_*$로 쓰고, 사상 $u : V' \to V$가 주는, $f$를 $f \circ u$로 보내는 선형사상 $\operatorname{Hom}_Q(V, W) \to \operatorname{Hom}_Q(V', W)$도 $u^*$로 쓴다.

1. (둘째 자리의 완전열) $V$가 표현이고 $\xi : 0 \to W' \xrightarrow{\varphi} W \xrightarrow{\psi} W'' \to 0$이 짧은 완전열이라 하자.
   - (i) $h \in \operatorname{Hom}_Q(V, W'')$일 때 $\delta(h) = h^*[\xi]$로 정한 함수 $\delta : \operatorname{Hom}_Q(V, W'') \to \operatorname{Ext}^1_Q(V, W')$은 선형이고, 다음 열은 완전하다.
     $$
     \begin{aligned}
     0 &\to \operatorname{Hom}_Q(V, W') \\
     &\xrightarrow{\varphi_*} \operatorname{Hom}_Q(V, W) \\
     &\xrightarrow{\psi_*} \operatorname{Hom}_Q(V, W'') \\
     &\xrightarrow{\ \delta\ } \operatorname{Ext}^1_Q(V, W') \\
     &\xrightarrow{\varphi_*} \operatorname{Ext}^1_Q(V, W) \\
     &\xrightarrow{\psi_*} \operatorname{Ext}^1_Q(V, W'') \to 0
     \end{aligned}
     $$
   - (ii) $h \in \operatorname{Hom}_Q(V, W'')$이고 $r_i : V_i \to W_i$($i \in Q_0$)가 $\psi_i \circ r_i = h_i$인 선형사상의 묶음이면, 모든 $a \in Q_1$에서 $\varphi_{\mathsf{t}(a)} \circ g_a = W_a \circ r_{\mathsf{s}(a)} - r_{\mathsf{t}(a)} \circ V_a$인 $g \in L_{Q_1}(V, W')$이 정확히 하나 있고 $\delta(h) = [g]$이다.
2. (첫째 자리의 완전열) $W$가 표현이고 $\xi : 0 \to V' \xrightarrow{\varphi} V \xrightarrow{\psi} V'' \to 0$이 짧은 완전열이라 하자.
   - (i) $h \in \operatorname{Hom}_Q(V', W)$일 때 $\delta'(h) = -h_*[\xi]$로 정한 함수 $\delta' : \operatorname{Hom}_Q(V', W) \to \operatorname{Ext}^1_Q(V'', W)$는 선형이고, 다음 열은 완전하다.
     $$
     \begin{aligned}
     0 &\to \operatorname{Hom}_Q(V'', W) \\
     &\xrightarrow{\psi^*} \operatorname{Hom}_Q(V, W) \\
     &\xrightarrow{\varphi^*} \operatorname{Hom}_Q(V', W) \\
     &\xrightarrow{\ \delta'\ } \operatorname{Ext}^1_Q(V'', W) \\
     &\xrightarrow{\psi^*} \operatorname{Ext}^1_Q(V, W) \\
     &\xrightarrow{\varphi^*} \operatorname{Ext}^1_Q(V', W) \to 0
     \end{aligned}
     $$
   - (ii) $h \in \operatorname{Hom}_Q(V', W)$이고 $r_i : V_i \to W_i$($i \in Q_0$)가 $r_i \circ \varphi_i = h_i$인 선형사상의 묶음이면, 모든 $a \in Q_1$에서 $g_a \circ \psi_{\mathsf{s}(a)} = W_a \circ r_{\mathsf{s}(a)} - r_{\mathsf{t}(a)} \circ V_a$인 $g \in L_{Q_1}(V'', W)$가 정확히 하나 있고 $\delta'(h) = [g]$이다.
3. (따름정리)
   - (i) $\psi : W \to W''$이 전사인 사상이면 $\psi_* : \operatorname{Ext}^1_Q(V, W) \to \operatorname{Ext}^1_Q(V, W'')$은 전사이다. 따라서 $\operatorname{Ext}^1_Q(V, W) = \{0\}$이고 $W''$이 $W$의 몫표현과 동형이면 $\operatorname{Ext}^1_Q(V, W'') = \{0\}$이다.
   - (ii) $\varphi : V' \to V$가 단사인 사상이면 $\varphi^* : \operatorname{Ext}^1_Q(V, W) \to \operatorname{Ext}^1_Q(V', W)$는 전사이다. 따라서 $\operatorname{Ext}^1_Q(V, W) = \{0\}$이고 $V'$이 $V$의 부분표현과 동형이면 $\operatorname{Ext}^1_Q(V', W) = \{0\}$이다.
   - (iii) (1)에서 $V = W''$이면 $\delta(1_{W''}) = [\xi]$이고, (2)에서 $W = V'$이면 $\delta'(1_{V'}) = -[\xi]$이다.
   - (iv) (1)에서 $h : V \to W''$에 대하여 $\psi \circ f = h$인 사상 $f : V \to W$가 있는 것은 정확히 $h^*[\xi] = 0$일 때이다. (2)에서 $h : V' \to W$에 대하여 $f \circ \varphi = h$인 사상 $f : V \to W$가 있는 것은 정확히 $h_*[\xi] = 0$일 때이다.
:::

:::english
$F$ is a field and $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver; loops and oriented cycles are allowed. Representations, morphisms and $\operatorname{Hom}_Q$; short exact sequences; $L_{Q_0}$, $L_{Q_1}$, $d_{V,W}$, $\operatorname{Ext}^1_Q$, $[g]$, $u^*$, $\psi_*$, and extensions $\xi$ and their classes $[\xi]$ are as in the items on them. A sequence of vector spaces over $F$ and linear maps is exact if, for any two consecutive maps, the image of the first equals the kernel of the second. All representations below are finite-dimensional.

We also write $\psi_*$ for the linear map $\operatorname{Hom}_Q(V, W) \to \operatorname{Hom}_Q(V, W'')$ sending $f$ to $\psi \circ f$, for a morphism $\psi : W \to W''$, and $u^*$ for the linear map $\operatorname{Hom}_Q(V, W) \to \operatorname{Hom}_Q(V', W)$ sending $f$ to $f \circ u$, for a morphism $u : V' \to V$.

1. (The sequence in the second place) Let $V$ be a representation and let $\xi : 0 \to W' \xrightarrow{\varphi} W \xrightarrow{\psi} W'' \to 0$ be a short exact sequence.
   - (i) The function $\delta : \operatorname{Hom}_Q(V, W'') \to \operatorname{Ext}^1_Q(V, W')$ defined by $\delta(h) = h^*[\xi]$ is linear, and the following sequence is exact.
     $$
     \begin{aligned}
     0 &\to \operatorname{Hom}_Q(V, W') \\
     &\xrightarrow{\varphi_*} \operatorname{Hom}_Q(V, W) \\
     &\xrightarrow{\psi_*} \operatorname{Hom}_Q(V, W'') \\
     &\xrightarrow{\ \delta\ } \operatorname{Ext}^1_Q(V, W') \\
     &\xrightarrow{\varphi_*} \operatorname{Ext}^1_Q(V, W) \\
     &\xrightarrow{\psi_*} \operatorname{Ext}^1_Q(V, W'') \to 0
     \end{aligned}
     $$
   - (ii) If $h \in \operatorname{Hom}_Q(V, W'')$ and $r_i : V_i \to W_i$ ($i \in Q_0$) is a family of linear maps with $\psi_i \circ r_i = h_i$, then there is exactly one $g \in L_{Q_1}(V, W')$ with $\varphi_{\mathsf{t}(a)} \circ g_a = W_a \circ r_{\mathsf{s}(a)} - r_{\mathsf{t}(a)} \circ V_a$ for all $a \in Q_1$, and $\delta(h) = [g]$.
2. (The sequence in the first place) Let $W$ be a representation and let $\xi : 0 \to V' \xrightarrow{\varphi} V \xrightarrow{\psi} V'' \to 0$ be a short exact sequence.
   - (i) The function $\delta' : \operatorname{Hom}_Q(V', W) \to \operatorname{Ext}^1_Q(V'', W)$ defined by $\delta'(h) = -h_*[\xi]$ is linear, and the following sequence is exact.
     $$
     \begin{aligned}
     0 &\to \operatorname{Hom}_Q(V'', W) \\
     &\xrightarrow{\psi^*} \operatorname{Hom}_Q(V, W) \\
     &\xrightarrow{\varphi^*} \operatorname{Hom}_Q(V', W) \\
     &\xrightarrow{\ \delta'\ } \operatorname{Ext}^1_Q(V'', W) \\
     &\xrightarrow{\psi^*} \operatorname{Ext}^1_Q(V, W) \\
     &\xrightarrow{\varphi^*} \operatorname{Ext}^1_Q(V', W) \to 0
     \end{aligned}
     $$
   - (ii) If $h \in \operatorname{Hom}_Q(V', W)$ and $r_i : V_i \to W_i$ ($i \in Q_0$) is a family of linear maps with $r_i \circ \varphi_i = h_i$, then there is exactly one $g \in L_{Q_1}(V'', W)$ with $g_a \circ \psi_{\mathsf{s}(a)} = W_a \circ r_{\mathsf{s}(a)} - r_{\mathsf{t}(a)} \circ V_a$ for all $a \in Q_1$, and $\delta'(h) = [g]$.
3. (Corollaries)
   - (i) If $\psi : W \to W''$ is a surjective morphism, then $\psi_* : \operatorname{Ext}^1_Q(V, W) \to \operatorname{Ext}^1_Q(V, W'')$ is surjective. Hence if $\operatorname{Ext}^1_Q(V, W) = \{0\}$ and $W''$ is isomorphic to a quotient of $W$, then $\operatorname{Ext}^1_Q(V, W'') = \{0\}$.
   - (ii) If $\varphi : V' \to V$ is an injective morphism, then $\varphi^* : \operatorname{Ext}^1_Q(V, W) \to \operatorname{Ext}^1_Q(V', W)$ is surjective. Hence if $\operatorname{Ext}^1_Q(V, W) = \{0\}$ and $V'$ is isomorphic to a subrepresentation of $V$, then $\operatorname{Ext}^1_Q(V', W) = \{0\}$.
   - (iii) In (1), if $V = W''$, then $\delta(1_{W''}) = [\xi]$; in (2), if $W = V'$, then $\delta'(1_{V'}) = -[\xi]$.
   - (iv) In (1), for $h : V \to W''$ there is a morphism $f : V \to W$ with $\psi \circ f = h$ exactly when $h^*[\xi] = 0$. In (2), for $h : V' \to W$ there is a morphism $f : V \to W$ with $f \circ \varphi = h$ exactly when $h_*[\xi] = 0$.
:::

## 직관

전사 $W \to W''$이 있다고 해서 $V \to W''$인 사상이 모두 $V \to W$로 올라가지는 않습니다. 꼭짓점마다 따로 올리는 일은 언제나 됩니다. 벡터공간에서는 전사를 따라 선형사상을 올릴 수 있기 때문입니다. 문제는 따로 올린 것들이 화살표와 맞물리는가입니다. 어긋나는 만큼을 화살표마다 적은 것이 $g$이고, 올리는 방법을 바꾸어도 바뀌지 않는 부분이 $\operatorname{Ext}^1_Q$의 원소 $\delta(h)$입니다. 어긋남이 $0$인 것이 올라가는 것과 같다는 말이 $\operatorname{Hom}_Q(V, W'')$에서의 완전성입니다.

이삿짐을 층마다 따로 옮긴 다음 계단에서 맞추어 보는 일과 비슷합니다. 층마다 옮기는 것은 언제나 되고, 계단에서 생기는 어긋남만 모아 따로 장부에 적습니다. 그 장부가 $\operatorname{Ext}^1_Q$입니다.

퀴버의 표현에서는 장부가 하나로 끝납니다. $\operatorname{Ext}^1_Q$는 화살표마다의 선형사상 전체를 나눈 것이고, 화살표마다의 선형사상은 아무 조건 없이 올릴 수 있어서 오른쪽 끝이 전사입니다. 화살표의 사상 사이에 관계식을 요구하면 이 전사가 깨질 수 있습니다. 아래의 반례에서 그런 경우를 봅니다.

부호는 (2)에서만 나옵니다. (1)에서는 어긋남을 부분 쪽으로 옮겨 적고 (2)에서는 몫 쪽에서 읽는데, 읽는 자리가 뺄셈의 뒤쪽이기 때문입니다. 완전열이라는 성질에는 부호가 상관없지만, 연결 사상의 값을 확대의 류로 쓸 때는 지켜야 합니다.

## 증명

:::idea
짧은 완전열에서 꼭짓점의 묶음의 공간들과 화살표의 묶음의 공간들이 각각 짧은 완전열을 이루고, $d$가 그 사이를 세로로 잇는다. 뱀 보조정리의 핵이 $\operatorname{Hom}_Q$이고 여핵이 $\operatorname{Ext}^1_Q$이다. 두 행의 양 끝이 모두 $0$이므로 여섯 항의 양 끝도 $0$이다.
:::

:::hint
벡터공간의 짧은 완전열에는 선형인 오른쪽 역이 있다. 그래서 $L(V_i, \cdot)$와 $L(\cdot, W_i)$를 취해도 짧은 완전열이다.
:::

:::hint
$\delta'$의 부호: $\psi$의 선형인 오른쪽 역 $\sigma$를 잡고, $\sigma$의 상에서 $0$이 되도록 $h$를 늘린 $r$를 쓴다.
:::

:::proof
체 $F$는 단위원을 갖는 가환환이고 $F$-가군은 $F$ 위의 벡터공간이므로([[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)) [[snake-lemma|뱀 보조정리]]를 벡터공간과 선형사상에 쓸 수 있다. 화살표 $a$를 정했을 때 $s = \mathsf{s}(a)$, $t = \mathsf{t}(a)$를 첨자로만 쓴다.

**선형사상의 공간의 두 완전열.** $0 \to A \xrightarrow{\varphi} B \xrightarrow{\psi} C \to 0$이 유한차원 벡터공간의 짧은 완전열이고 $D$가 유한차원 벡터공간이라 하자. $C$의 기저의 각 벡터에 그 벡터로 가는 $B$의 원소를 대응시켜 $\psi \circ \sigma = i_C$인 선형사상 $\sigma : C \to B$를 잡는다([[dual-space|쌍대공간과 쌍대기저]]의 (1)). $\psi(b - \sigma\psi b) = 0$이므로 $\varphi(\rho(b)) = b - \sigma(\psi(b))$인 $\rho(b) \in A$가 정확히 하나 있고, $\varphi$가 단사인 선형사상이므로 $\rho : B \to A$는 선형이다. $\rho \circ \varphi = i_A$이고 $\rho \circ \sigma = 0$이다.

(가) $0 \to L(D, A) \to L(D, B) \to L(D, C) \to 0$은 완전하다. 여기서 사상은 앞에 $\varphi$, $\psi$를 합성하는 것이다. $\varphi \circ f = 0$이면 $f = 0$이다. $\psi \circ f = 0$이면 $f = \varphi \circ (\rho \circ f)$이고, 거꾸로 $\psi \circ \varphi = 0$이다. $f \in L(D, C)$이면 $\psi \circ (\sigma \circ f) = f$이다.

(나) $0 \to L(C, D) \to L(B, D) \to L(A, D) \to 0$은 완전하다. 여기서 사상은 뒤에 $\psi$, $\varphi$를 합성하는 것이다. $\psi$가 전사이므로 $f \circ \psi = 0$이면 $f = 0$이다. $f \circ \varphi = 0$이면 $f = f \circ \varphi \circ \rho + f \circ \sigma \circ \psi = (f \circ \sigma) \circ \psi$이고, 거꾸로 $\psi \circ \varphi = 0$이다. $f \in L(A, D)$이면 $(f \circ \rho) \circ \varphi = f$이다.

**(1)의 증명.** (가)를 꼭짓점마다, 화살표마다 쓰고 유한 개를 성분마다 모으면 다음 그림의 두 행이 짧은 완전열이다. 여기서만 $L_{Q_0}(V, Y)$를 $L_0(Y)$로, $L_{Q_1}(V, Y)$를 $L_1(Y)$로 줄여 쓴다. 세로 사상은 왼쪽부터 $d_{V,W'}$, $d_{V,W}$, $d_{V,W''}$이다.
$$
\begin{array}{ccc}
L_0(W') \to & L_0(W) & \to L_0(W'') \\
\downarrow & \downarrow & \downarrow \\
L_1(W') \to & L_1(W) & \to L_1(W'')
\end{array}
$$
사상 $\psi$에 대하여 $\psi_t \circ (W_a \circ f_s - f_t \circ V_a) = W''_a \circ (\psi_s \circ f_s) - (\psi_t \circ f_t) \circ V_a$이고 $\varphi$에 대해서도 같은 계산이 되므로 두 네모가 교환한다. 곧 이것은 뱀 그림이고, 위의 왼쪽 가로 사상은 단사, 아래의 오른쪽 가로 사상은 전사이다. 퀴버의 표현의 확대와 Ext¹의 (1)에 의해 세 핵은 $\operatorname{Hom}_Q$이고, 정의에 의해 세 여핵은 $\operatorname{Ext}^1_Q$이다. 핵과 여핵 사이의 유도한 사상은 진술의 $\varphi_*$, $\psi_*$이다. 뱀 보조정리의 (4)와 (5)에 의해, $\delta$ 자리에 뱀 준동형 $\delta_0$을 놓은 여섯 항의 열은 양 끝의 $0$까지 완전하다.

(ii)의 $h$와 $(r_i)$에 대하여, 묶음 $r = (r_i) \in L_{Q_0}(V, W)$는 $h$로 가고 $d_{V,W}(r)$는 $d_{V,W''}(h) = 0$으로 간다. 그러므로 아랫행의 완전성에 의해 $(\varphi_t \circ g_a)_a = d_{V,W}(r)$인 $g \in L_{Q_1}(V, W')$이 정확히 하나 있고, $(r, g)$가 $h$의 $\delta$-쌍이므로 뱀 보조정리의 (3)의 (iii)에 의해 $\delta_0(h) = [g]$이다.

이제 $\delta_0(h) = h^*[\xi]$임을 보이자. $\psi_i \circ \sigma_i$가 항등함수인 선형사상 $\sigma_i : W''_i \to W_i$를 잡는다. [[first-extension-space-of-representations|퀴버의 표현의 확대와 Ext¹]]의 (3)과 (4)의 (ii)에 의해 $\varphi_t \circ g^0_a = W_a \circ \sigma_s - \sigma_t \circ W''_a$인 $g^0 \in L_{Q_1}(W'', W')$이 있고 $[\xi] = [g^0]$이다. $r_i = \sigma_i \circ h_i$로 두면 $\psi_i \circ r_i = h_i$이고, $h$가 사상이므로
$$
\begin{aligned}
&W_a \circ r_s - r_t \circ V_a \\
&\quad = W_a \circ \sigma_s \circ h_s - \sigma_t \circ h_t \circ V_a \\
&\quad = (W_a \circ \sigma_s - \sigma_t \circ W''_a) \circ h_s \\
&\quad = \varphi_t \circ g^0_a \circ h_s
\end{aligned}
$$
이다. 따라서 $g_a = g^0_a \circ h_s$이고 $\delta_0(h) = h^*[g^0] = h^*[\xi]$이다. $\delta = \delta_0$이므로 (i)과 (ii)가 성립한다.

**(2)의 증명.** (나)를 꼭짓점마다, 화살표마다 쓰면 다음 그림의 두 행이 짧은 완전열이다. 여기서만 $L_{Q_0}(Y, W)$를 $L^0(Y)$로, $L_{Q_1}(Y, W)$를 $L^1(Y)$로 줄여 쓴다. 세로 사상은 왼쪽부터 $d_{V'',W}$, $d_{V,W}$, $d_{V',W}$이다.
$$
\begin{array}{ccc}
L^0(V'') \to & L^0(V) & \to L^0(V') \\
\downarrow & \downarrow & \downarrow \\
L^1(V'') \to & L^1(V) & \to L^1(V')
\end{array}
$$
사상 $\psi$에 대하여 $(W_a \circ f_s - f_t \circ V''_a) \circ \psi_s = W_a \circ (f_s \circ \psi_s) - (f_t \circ \psi_t) \circ V_a$이고 $\varphi$에 대해서도 같은 계산이 되므로 두 네모가 교환한다. (1)에서와 같이 뱀 보조정리의 (4)와 (5)에 의해, $\delta'$ 자리에 이 그림의 뱀 준동형 $\delta'_0$을 놓은 여섯 항의 열은 양 끝의 $0$까지 완전하다. (ii)의 $h$와 $(r_i)$에 대하여 묶음 $(r_i)$는 $h$로 가므로, $(g_a \circ \psi_s)_a = d_{V,W}((r_i))$인 $g$가 정확히 하나 있고 $\delta'_0(h) = [g]$이다.

$\delta'_0(h) = -h_*[\xi]$임을 보이자. 앞의 준비를 꼭짓점마다 써서 $\psi_i \circ \sigma_i$가 항등함수인 $\sigma_i : V''_i \to V_i$와, $\rho_i \circ \varphi_i$가 항등함수이고 $\rho_i \circ \sigma_i = 0$인 $\rho_i : V_i \to V'_i$를 잡는다. 앞에서처럼 $\varphi_t \circ g^0_a = V_a \circ \sigma_s - \sigma_t \circ V''_a$인 $g^0 \in L_{Q_1}(V'', V')$이 있고 $[\xi] = [g^0]$이다. $r_i = h_i \circ \rho_i$로 두면 $r_i \circ \varphi_i = h_i$이고 $r_i \circ \sigma_i = 0$이다. 이 묶음에 대응하는 $g$에 대하여
$$
\begin{aligned}
g_a &= g_a \circ \psi_s \circ \sigma_s \\
&= W_a \circ r_s \circ \sigma_s - r_t \circ V_a \circ \sigma_s \\
&= -\,r_t \circ (\varphi_t \circ g^0_a + \sigma_t \circ V''_a) \\
&= -\,h_t \circ g^0_a
\end{aligned}
$$
이다. 따라서 $\delta'_0(h) = -h_*[g^0] = -h_*[\xi]$이다. $\delta' = \delta'_0$이므로 (i)과 (ii)가 성립한다.

**(3)의 증명.** (i) $\psi$가 전사이면 $0 \to \operatorname{Ker} \psi \to W \to W'' \to 0$이 짧은 완전열이므로 (1)의 열의 오른쪽 끝에서 나온다. $W''$이 $W$의 몫표현과 동형이면 전사인 사상 $W \to W''$이 있다. (ii) $\varphi$가 단사이면 $0 \to V' \to V \to V/\operatorname{Ran} \varphi \to 0$이 짧은 완전열이므로 (2)의 열의 오른쪽 끝에서 나온다. $V'$이 $V$의 부분표현과 동형이면 단사인 사상 $V' \to V$가 있다. (iii)은 $(1_{W''})^*$와 $(1_{V'})_*$가 항등함수이기 때문이다. (iv)는 (1)과 (2)의 열의 셋째 항에서의 완전성 $\operatorname{Ran} \psi_* = \operatorname{Ker} \delta$, $\operatorname{Ran} \varphi^* = \operatorname{Ker} \delta'$이다.
:::

## 예시와 반례

:::example[화살표 하나에서 여섯 항을 적기]
$a : 1 \to 2$에서 두 꼭짓점이 $F$이고 $a$가 항등함수인 표현을 $P$라 하고, 짧은 완전열 $\xi : 0 \to \mathsf{S}_2 \to P \to \mathsf{S}_1 \to 0$을 봅시다. $V = \mathsf{S}_1$로 (1)의 열을 만들면 여섯 항의 차원은 차례로 $0, 0, 1, 1, 0, 0$입니다. $\operatorname{Hom}_Q(\mathsf{S}_1, P) = \{0\}$이므로 $\delta$가 단사이고, $\operatorname{Ext}^1_Q(\mathsf{S}_1, \mathsf{S}_2)$가 $1$차원이므로 동형사상입니다. $\delta(1_{\mathsf{S}_1}) = [\xi] \ne 0$이므로 $\xi$는 갈라지지 않습니다.
:::

:::example[부호가 보이는 경우]
같은 $\xi$에서 $W = \mathsf{S}_2$로 (2)의 열을 만들어 봅시다. $\delta'(1_{\mathsf{S}_2}) = -[\xi]$입니다. 직접 계산하면, $r_1 = 0$이고 $r_2$가 항등함수인 묶음은 $\mathsf{S}_2 \to P$와 합성해 $1_{\mathsf{S}_2}$가 되고, 화살표에서 $0 - r_2 \circ P_a$는 $-1$을 곱하는 사상입니다. 한편 (1)의 식으로 구한 $[\xi]$의 화살표 성분은 $1$입니다. $F$의 표수가 $2$이면 둘이 같고, 아니면 다릅니다.
:::

:::counterexample[관계식을 요구하면 오른쪽 끝의 전사가 깨질 수 있다]
고리 퀴버의 표현 가운데 $V_a \circ V_a = 0$인 것만 보고, 확대도 가운데 표현이 이 조건을 만족하는 것만 본다고 합시다. 이것은 $R = F[X]/(X^2)$ 위의 유한차원 가군과 그 확대를 보는 것과 같습니다. $A$를 $F^2$과 행렬 $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이 주는 표현, $S = \mathsf{S}_1$이라 하면 $S$는 $A$의 부분표현과 동형입니다.

조건을 만족하는 $0 \to S \to E \to A \to 0$은 모두 갈라집니다. $A$는 한 벡터 $x$와 $A_ax$를 기저로 갖는데, $x$로 가는 $y \in E_1$을 잡고 $x$를 $y$로, $A_ax$를 $E_ay$로 보내면 $E_aE_ay = 0$이므로 사상이 됩니다. 그러나 $0 \to S \to A \to S \to 0$은 조건을 만족하는 $S$의 $S$에 의한 확대이고 갈라지지 않습니다. 따라서 이 제한된 뜻의 확대에서는 (3)의 (ii)의 둘째 문장이 성립하지 않습니다.
:::

## 확인 질문

:::check[Ext¹(V, W′) 이 {0} 이면 (1)의 열에서 무엇을 알 수 있을까요?]
$\delta = 0$이므로 모든 사상 $V \to W''$이 $W$로 올라갑니다. 또 $\operatorname{Ext}^1_Q(V, W)$와 $\operatorname{Ext}^1_Q(V, W'')$이 $\psi_*$로 동형이고, $\operatorname{Hom}_Q$ 셋은 짧은 완전열을 이룹니다.
:::

:::check[여섯 항 완전열에서 차원의 교대합은 얼마일까요?]
$0$입니다. (1)의 열에서 $\dim \operatorname{Hom}$에서 $\dim \operatorname{Ext}^1$을 뺀 값을 $W'$, $W$, $W''$마다 $h'$, $h$, $h''$으로 쓰면 $h = h' + h''$이라는 말이고, [[euler-form-as-hom-minus-ext|Hom 과 Ext¹ 의 차원의 차]]의 (3)과 같습니다.
:::
