---
title: 1차 특이 호몰로지와 기본군
title_en: First Singular Homology and the Fundamental Group
aliases: [후레비치 사상, 1차 후레비치 정리, 기본군의 아벨화와 1차 특이 호몰로지, Hurewicz map, Hurewicz theorem in degree one, abelianization of the fundamental group]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10", "55Q05"]
level: grad
summary: 닫힌 연속 경로를 1-단체로 보면 기본군에서 1차 특이 호몰로지로 가는 준동형이 나온다. 경로연결인 공간에서는 이 준동형이 전사이고 핵이 교환자 부분군이다. 공간에 다른 조건은 두지 않는다. 밑점과 연속함수에 대한 자연성, 원의 1차 호몰로지도 적는다.
requires: [module, singular-simplex-and-chain-complex, singular-homology, continuous-path, path-homotopy, fundamental-group, change-of-base-point, induced-homomorphism, commutator-subgroup, path-component, fundamental-group-of-circle, free-module-on-a-set, realization-of-a-simplex-is-contractible, contractible-space, simply-connected-space, groupoid-laws-for-paths, first-isomorphism-theorem, singular-homology-and-path-components, hawaiian-earring, fundamental-group-of-a-wedge-of-circles]
sources:
  - ref: chen-napkin
    loc: "Singular homology 장, The singular homology groups 절, Theorem [Hurewicz theorem]과 두 Remark, tex/homology/singular.tex:171–184, 242–285, 그리고 그 뒤의 예, tex/homology/singular.tex:287–352; The long exact sequence 장, Proposition [The homology groups of the figure eight], tex/homology/long-exact.tex:372–415"
    checked: original
    note: "출처는 (2)와 (3)의 자연성을 진술하고 'We won't prove this but you can see it roughly from the example'이라고 적는다. 증명은 이 사이트의 것이다. 반례 '후레비치 사상이 단사가 아닌 공간'의 공간은 342–352 행의 예 The first homology group of the figure eight 와 같고, 그 1차 호몰로지는 long-exact.tex:372–415 에서 계산한다. 확인 질문 '아벨화가 자명한 군'의 상황은 182–183 행에도 적혀 있다. (5)의 원의 1차 호몰로지는 287–296 행의 예와 같은 결과이다."
  - ref: miller-devalapurkar-algebraic-topology
    loc: "2 More about homology, Example 2.1, pp. 7–8; 47 Action of π1, simple spaces, and the Hurewicz theorem, Definition 47.9, p. 149"
    checked: original
    note: "(1)의 (i)과 (iv)가 이 예의 내용이다. 출처도 두 꼭짓점을 같은 점으로 보내는 2-단체와 상수 2-단체를 쓴다. 149쪽은 후레비치 사상을 모든 차수에서 정하고, 1차에서 기본군의 아벨화와 H_1 사이의 동형을 준다는 (2)를 진술한 뒤 증명은 다른 책에 맡긴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$X$, $Y$는 위상공간이고 계수는 $\mathbb{Z}$이다. 아벨군은 $\mathbb{Z}$-[[module|가군]]으로 본다. 연속 경로 $\gamma$가 주는 $1$-단체 $\hat\gamma$와 특이 사슬은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이고, $H_1(X)$, $B_1(X)$, $f_*$는 [[singular-homology|특이 호몰로지]]의 것이다. 연속 경로와 이은 연속 경로 $\gamma \ast \delta$, 거꾸로 가는 연속 경로 $\gamma^-$는 [[continuous-path|연속 경로]]의 것, 경로 호모토픽은 [[path-homotopy|경로 호모토피]]의 것이다. $\pi_1(X, x_0)$은 [[fundamental-group|기본군]]의 것, $\beta_\alpha$는 [[change-of-base-point|밑점 바꾸기]]의 것, $f$가 기본군에 유도하는 준동형은 [[induced-homomorphism|연속사상이 유도하는 준동형]]의 것이다. $\langle \operatorname{Comm}(G) \rangle$는 [[commutator-subgroup|교환자 부분군]]이다. 경로류와 호몰로지류를 구별하려고 이 항목에서는 호몰로지류를 $z + B_1(X)$로 쓴다.

다음이 성립한다.

1. (경로와 사슬) $\gamma$, $\delta$가 $X$의 연속 경로라 하자.
   - (i) $\gamma$가 상수 연속 경로이면 $\hat\gamma \in B_1(X)$이다.
   - (ii) $\gamma$와 $\delta$가 경로 호모토픽이면 $\hat\gamma - \hat\delta \in B_1(X)$이다.
   - (iii) $\gamma(1) = \delta(0)$이고 $\omega = \gamma \ast \delta$이면 $\hat\omega - \hat\gamma - \hat\delta \in B_1(X)$이다.
   - (iv) $\omega = \gamma^-$이면 $\hat\omega + \hat\gamma \in B_1(X)$이다.
2. (경로연결 공간) $x_0 \in X$이면, $x_0$에서의 닫힌 연속 경로 $\gamma$마다
   $$
   \chi([\gamma]) = \hat\gamma + B_1(X)
   $$
   인 준동형 $\chi : \pi_1(X, x_0) \to H_1(X)$가 정확히 하나 있다. 이것을 **후레비치 사상**(Hurewicz map)이라 하고, 밑점을 밝힐 때 $\chi_{x_0}$으로 쓴다. $X$가 경로연결이면 $\chi$는 전사이고 $\operatorname{Ker} \chi = \langle \operatorname{Comm}(\pi_1(X, x_0)) \rangle$이다. 따라서 $\chi$는 동형사상
   $$
   \begin{aligned}
   &\pi_1(X, x_0) / \langle \operatorname{Comm}(\pi_1(X, x_0)) \rangle \\
   &\to H_1(X)
   \end{aligned}
   $$
   를 유도한다.
3. (자연성과 밑점) $f : X \to Y$가 연속이고 $x_0 \in X$이면 $f_* \circ \chi_{x_0} = \chi_{f(x_0)} \circ f_*$이다. 왼쪽의 $f_*$는 $H_1$의 것, 오른쪽의 $f_*$는 기본군의 것이다. $\alpha$가 $x_0$에서 $x_1$로 가는 $X$의 연속 경로이면 $\chi_{x_1} \circ \beta_\alpha = \chi_{x_0}$이다.
4. (경로연결이 아닐 때) $x_0 \in X$이고 $P$가 $x_0$을 포함하는 $X$의 [[path-component|경로 성분]]이며 $i : P \to X$가 포함함수이면 $\operatorname{Ker} \chi_{x_0} = \langle \operatorname{Comm}(\pi_1(X, x_0)) \rangle$이고, $\chi_{x_0}$의 상은 $i_*(H_1(P))$이다.
5. (원) $\eta_n$이 [[fundamental-group-of-circle|원의 기본군]]의 것이면 $n$을 $\hat\eta_n + B_1(\mathbb{T})$로 보내는 함수는 $\mathbb{Z}$에서 $H_1(\mathbb{T})$로의 동형사상이다. $X$가 단일연결 공간이면 $H_1(X)$는 영가군이다.
:::

:::english
Let $X$, $Y$ be topological spaces, with coefficients in $\mathbb{Z}$; abelian groups are regarded as $\mathbb{Z}$-modules. To distinguish path classes from homology classes, homology classes are written $z + B_1(X)$ in this entry.

The following hold.

1. (Paths and chains) Let $\gamma$, $\delta$ be continuous paths in $X$.
   - (i) If $\gamma$ is a constant path, then $\hat\gamma \in B_1(X)$.
   - (ii) If $\gamma$ and $\delta$ are path homotopic, then $\hat\gamma - \hat\delta \in B_1(X)$.
   - (iii) If $\gamma(1) = \delta(0)$ and $\omega = \gamma \ast \delta$, then $\hat\omega - \hat\gamma - \hat\delta \in B_1(X)$.
   - (iv) If $\omega = \gamma^-$, then $\hat\omega + \hat\gamma \in B_1(X)$.
2. (Path-connected spaces) If $x_0 \in X$, there is exactly one homomorphism $\chi : \pi_1(X, x_0) \to H_1(X)$ with $\chi([\gamma]) = \hat\gamma + B_1(X)$ for every loop $\gamma$ at $x_0$. It is the **Hurewicz map**, written $\chi_{x_0}$ when the base point is to be shown. If $X$ is path-connected, $\chi$ is surjective with kernel $\langle \operatorname{Comm}(\pi_1(X, x_0)) \rangle$. Hence $\chi$ induces an isomorphism $\pi_1(X, x_0) / \langle \operatorname{Comm}(\pi_1(X, x_0)) \rangle \to H_1(X)$.
3. (Naturality and base points) If $f : X \to Y$ is continuous and $x_0 \in X$, then $f_* \circ \chi_{x_0} = \chi_{f(x_0)} \circ f_*$, where $f_*$ on the left is the map on $H_1$ and $f_*$ on the right is the map on fundamental groups. If $\alpha$ is a continuous path in $X$ from $x_0$ to $x_1$, then $\chi_{x_1} \circ \beta_\alpha = \chi_{x_0}$.
4. (Spaces that are not path-connected) If $x_0 \in X$, $P$ is the path component of $X$ containing $x_0$ and $i : P \to X$ is the inclusion, then $\operatorname{Ker} \chi_{x_0} = \langle \operatorname{Comm}(\pi_1(X, x_0)) \rangle$ and the image of $\chi_{x_0}$ is $i_*(H_1(P))$.
5. (The circle) With $\eta_n$ as in the computation of the fundamental group of the circle, sending $n$ to $\hat\eta_n + B_1(\mathbb{T})$ is an isomorphism from $\mathbb{Z}$ to $H_1(\mathbb{T})$. If $X$ is simply connected, $H_1(X)$ is zero.
:::

## 직관

닫힌 경로는 그 자체로 $1$-순환입니다. 기본군은 밑점을 붙잡고 순서를 지켜 경로를 잇고, 호몰로지는 밑점도 순서도 잊고 더합니다. 그래서 기본군에서 호몰로지로 가는 길은 늘 있고, 순서를 잊는 만큼 잃습니다. (2)는 잃는 것이 그것**뿐**이라고 말합니다. $aba^{-1}b^{-1}$ 꼴의 원소들이 만드는 부분군만 사라집니다.

[[first-homology-as-abelianization|단체 복합체의 실현에 대한 같은 정리]]는 변 경로로 셌으므로 유한 복합체에만 통했습니다. 여기서는 경로연결이라는 것 말고는 공간에 아무 조건이 없습니다. 기본군을 적어 낼 수 없는 공간에서도 성립하므로, 기본군에 대해 아는 일부의 사실을 호몰로지로 옮길 수 있습니다.

핵을 구하는 방법은 거꾸로 가는 길을 만드는 것입니다. $\hat\gamma$가 사슬의 경계이면 그 사슬에 나오는 삼각형은 유한 개입니다. 삼각형의 꼭짓점마다 밑점에서 가는 길을 하나씩 정해 두면 변마다 닫힌 경로가 생기고, 삼각형 하나의 세 변은 기본군에서 관계 하나를 줍니다. 그 관계를 모두 곱하되 순서를 잊으면 $[\gamma]$가 사라집니다.

## 증명

:::idea
(1)은 작은 사슬을 하나씩 적는 것이다. (2)의 핵은, 유한 개의 꼭짓점에 밑점에서 가는 경로를 붙여 변의 자유 아벨군에서 $\pi_1$의 아벨화로 가는 준동형을 만들고, 삼각형의 경계가 거기서 항등원이 된다는 것으로 구한다.
:::

:::hint
$\Delta^2$는 단일연결이므로 $v_0$에서 $v_1$을 거쳐 $v_2$로 가는 경로와 바로 $v_2$로 가는 경로는 경로 호모토픽합니다. 이것을 $\tau : \Delta^2 \to X$로 옮기면 무엇을 얻습니까?
:::

:::hint
순환 $\sum n_k\sigma_k$에서 $\sigma_k$의 두 끝에 밑점에서 가는 경로를 붙이면 닫힌 경로가 됩니다. 붙인 경로들은 다 더하면 왜 사라집니까?
:::

:::proof
**(1).** (i) $\gamma$의 값이 모두 $x$이면, 모든 값이 $x$인 $2$-단체의 세 면은 모두 $\hat\gamma$이므로 그 경계는 $\hat\gamma - \hat\gamma + \hat\gamma = \hat\gamma$이다.

(ii) $F : [0, 1] \times [0, 1] \to X$가 $x$에서 $y$로 가는 $\gamma$에서 $\delta$로의 경로 호모토피라 하자. $[0, 1] \times [0, 1]$의 $2$-사슬
$$
\begin{aligned}
c &= [(0,0), (1,0), (1,1)] \\
&\quad - [(0,0), (0,1), (1,1)]
\end{aligned}
$$
의 경계에서는 $[(0,0), (1,1)]$이 지워져
$$
\begin{aligned}
\partial c &= [(0,0), (1,0)] - [(0,1), (1,1)] \\
&\quad + [(1,0), (1,1)] - [(0,0), (0,1)]
\end{aligned}
$$
이다. $F_\sharp$을 쓰면 앞의 두 항은 $\hat\gamma$와 $-\hat\delta$가 되고, 뒤의 두 항은 $y$와 $x$의 상수 연속 경로가 주는 $1$-단체의 $1$배와 $-1$배가 된다. (i)에 의해 뒤의 둘은 $B_1(X)$에 든다.

(iii) 아핀 단체 $[0, \tfrac{1}{2}, 1] : \Delta^2 \to [0, 1]$에 대하여 $\tau = \omega \circ [0, \tfrac{1}{2}, 1]$이라 하자. 그 면은 $\omega \circ [\tfrac{1}{2}, 1]$, $\omega \circ [0, 1]$, $\omega \circ [0, \tfrac{1}{2}]$이고, $t \in \Delta^1$에서의 값은 차례로 $\omega(\tfrac{1}{2} + \tfrac{1}{2}t_1) = \delta(t_1)$, $\omega(t_1)$, $\omega(\tfrac{1}{2}t_1) = \gamma(t_1)$이다. 그러므로 $\partial\tau = \hat\delta - \hat\omega + \hat\gamma$이다.

(iv) $\tau = \gamma \circ [0, 1, 0]$의 면은 차례로 $\gamma \circ [1, 0] = \hat\omega$, $\gamma \circ [0, 0]$, $\gamma \circ [0, 1] = \hat\gamma$이다. 가운데는 상수 연속 경로의 것이므로 (i)에 의해 $\hat\omega + \hat\gamma \in B_1(X)$이다.

**(2).** 닫힌 연속 경로 $\gamma$에서 $\partial\hat\gamma = \gamma(1) - \gamma(0) = 0$이므로 $\hat\gamma$는 순환이다. (1)의 (ii)에 의해 류는 $[\gamma]$만으로 정해지고, (1)의 (iii)과 기본군의 (2)에 의해 $\chi$는 준동형이다. 식이 모든 원소의 값을 정하므로 하나뿐이다. 이제 $X$가 경로연결이라 하자.

*전사.* $z = \sum_{k=1}^{m} n_k\sigma_k \in Z_1(X)$라 하고 $\sigma_k = \hat\gamma_k$라 하자. $\gamma_k$의 끝점 전체와 $x_0$의 집합 $V$는 유한하다. $y \in V$마다 $x_0$에서 $y$로 가는 연속 경로 $\lambda_y$를 하나씩 고른다. $u = \gamma_k(0)$, $w = \gamma_k(1)$이면 $\omega_k = (\lambda_u \ast \gamma_k) \ast \lambda_w^-$는 $x_0$에서의 닫힌 연속 경로이고, (1)의 (iii), (iv)에 의해
$$
\hat\omega_k - \bigl(\hat\lambda_u + \hat\gamma_k - \hat\lambda_w\bigr) \in B_1(X)
$$
이다. $y \in V$를 $\hat\lambda_y$로 보내는 준동형 $\Lambda : \mathbb{Z}^{(V)} \to C_1(X)$를 두면 괄호 안은 $\sigma_k - \Lambda(\partial\sigma_k)$이다. $n_k$를 곱해 더하면 $\sum_k n_k\hat\omega_k - z + \Lambda(\partial z) \in B_1(X)$이고 $\partial z = 0$이다. 그러므로 $z$의 류는 $\chi([\omega_1]^{n_1} \cdots [\omega_m]^{n_m})$이다.

*핵.* $H_1(X)$가 아벨군이므로 교환자 부분군의 (5)에 의해 교환자 부분군은 핵에 든다. 거꾸로 $\chi([\gamma]) = 0$이라 하고 $\hat\gamma = \partial c$, $c = \sum_{k=1}^{m} n_k\tau_k \in C_2(X)$라 하자. $\tau_k(v_0), \tau_k(v_1), \tau_k(v_2)$ 전체와 $x_0$의 집합 $V$는 유한하다. $y \in V$마다 $x_0$에서 $y$로 가는 연속 경로 $\lambda_y$를 하나씩 고르되 $\lambda_{x_0}$은 상수 연속 경로로 한다.

$G = \pi_1(X, x_0)$, $\bar{G} = G/\langle \operatorname{Comm}(G) \rangle$라 하자. $\bar{G}$는 아벨군이고(교환자 부분군의 (3)), 연산을 덧셈으로 적는다. 양 끝점이 $V$에 드는 연속 경로가 주는 $1$-단체의 집합을 $E \subseteq \operatorname{Sing}_1(X)$라 하면, [[free-module-on-a-set|집합 위의 자유 가군]]의 (4)에 의해 $u$에서 $w$로 가는 연속 경로 $\alpha$가 주는 $\hat\alpha \in E$를 $[\lambda_u][\alpha][\lambda_w^-] \in G$의 잉여류로 보내는 준동형 $\varphi : \mathbb{Z}^{(E)} \to \bar{G}$가 있다.

$\tau = \tau_k$라 하고 $[v_0, v_1]$, $[v_1, v_2]$, $[v_0, v_2]$가 주는 $\Delta^2$의 연속 경로를 $\alpha'$, $\beta'$, $\omega'$이라 하자. $\Delta^2$는 공집합이 아닌 볼록집합이므로 [[realization-of-a-simplex-is-contractible|볼록집합과 단체의 실현은 축약가능하다]]의 (2)에 의해 [[contractible-space|축약가능]]하고, 축약가능한 공간의 (2)에 의해 [[simply-connected-space|단일연결]]이다. 단일연결 공간의 (2)에 의해 $\alpha' \ast \beta'$과 $\omega'$은 경로 호모토픽이다. $\alpha = \tau \circ \alpha'$, $\beta = \tau \circ \beta'$, $\omega = \tau \circ \omega'$이면 $[\alpha][\beta] = [\omega]$이고 $\partial\tau = \hat\beta - \hat\omega + \hat\alpha$이다. $y_i = \tau(v_i)$로 쓰면 $G$에서
$$
\begin{aligned}
&[\lambda_{y_0}][\alpha][\lambda_{y_1}^-] \cdot [\lambda_{y_1}][\beta][\lambda_{y_2}^-] \\
&= [\lambda_{y_0}][\alpha][\beta][\lambda_{y_2}^-] \\
&= [\lambda_{y_0}][\omega][\lambda_{y_2}^-]
\end{aligned}
$$
이다([[groupoid-laws-for-paths|군양 법칙]]의 (3), (4), (5)). 그러므로 $\varphi(\partial\tau) = 0$이다. 모든 $\partial\tau_k$가 $\mathbb{Z}^{(E)}$에 들므로
$$
\varphi(\hat\gamma) = \sum_{k=1}^{m} n_k\,\varphi(\partial\tau_k) = 0
$$
이다. $\lambda_{x_0}$이 상수 연속 경로이므로 $\varphi(\hat\gamma)$는 $[\gamma]$의 잉여류이다. 곧 $[\gamma] \in \langle \operatorname{Comm}(G) \rangle$이다. 마지막 말은 [[first-isomorphism-theorem|제1 동형 정리]]이다.

**(3).** 특이 단체와 특이 사슬 복합체의 (6)에 의해 $f_\sharp(\hat\gamma)$는 $f \circ \gamma$가 주는 $1$-단체이다. $\beta_\alpha([\gamma])$는 $(\alpha^- \ast \gamma) \ast \alpha$의 경로류이고, (1)의 (iii), (iv)에 의해 그 $1$-단체는 $B_1(X)$를 법으로 $-\hat\alpha + \hat\gamma + \hat\alpha = \hat\gamma$와 같다.

**(4).** $[0, 1]$과 $[0, 1] \times [0, 1]$은 경로연결이고 연속함수의 상도 그러므로, $x_0$을 지나는 $X$의 연속 경로와 그런 경로 사이의 경로 호모토피의 상은 $P$에 든다(경로 성분의 (4), (5)). 따라서 경로 호모토피의 (4)에 의해 $i$가 유도하는 $\pi_1(P, x_0) \to \pi_1(X, x_0)$은 동형사상이다. (3)에 의해 $\chi_{x_0}$은 이 동형사상의 역과 $P$의 후레비치 사상 $\chi^P$와 $i_*$를 차례로 합성한 것이다. [[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (4)의 (ii)에 의해 $i_*$는 단사이다. $P$는 경로연결이므로 (2)를 쓰면 상은 $i_*(H_1(P))$이고, 핵은 $\langle \operatorname{Comm}(\pi_1(P, x_0)) \rangle$의 상, 곧 $\langle \operatorname{Comm}(\pi_1(X, x_0)) \rangle$이다.

**(5).** $\mathbb{T}$는 $[0, 1]$의 $\eta_1$에 의한 상이므로 경로연결이다. 원의 기본군의 (4)에 의해 $n$을 $[\eta_n]$으로 보내는 함수는 $\mathbb{Z}$에서 아벨군 $\pi_1(\mathbb{T}, 1)$로의 동형사상이고, 교환자 부분군의 (4)와 (2)에 의해 $\chi$는 동형사상이다. 공집합이 아닌 단일연결 공간에서는 $\pi_1(X, x_0)$의 원소가 하나뿐이고 $\chi$가 전사이므로 $H_1(X)$는 영가군이다. 공집합이면 사슬이 모두 $0$이다.
:::

## 예시와 반례

:::example[하와이 귀걸이의 1차 호몰로지]
[[hawaiian-earring|하와이 귀걸이]] $X$는 한 점을 함께 지나는 원이 무한히 많이 모인 경로연결 공간입니다. 그 항목의 (6)에는 $\varphi_n([c_n]) = 1$이고 $m \ne n$이면 $\varphi_n([c_m]) = 0$인 준동형 $\varphi_n : \pi_1(X, 0) \to \mathbb{Z}$가 있습니다. $\mathbb{Z}$가 아벨군이므로 $\varphi_n$은 교환자 부분군에서 $0$이고, (2)에 의해 $\psi_n \circ \chi = \varphi_n$인 준동형 $\psi_n : H_1(X) \to \mathbb{Z}$가 있습니다.

$m$개의 류 $\chi([c_1]), \dots, \chi([c_m])$의 일차결합 $\sum n_k\chi([c_k])$가 $0$이면 $\psi_k$를 써서 모든 $n_k = 0$입니다. $m$이 무엇이든 그러하므로 $H_1(X)$는 유한 개의 원소로 생성되지 않습니다.
:::

:::counterexample[후레비치 사상이 단사가 아닌 공간]
원 두 개의 쐐기공간 $\mathbf{W}_2$의 기본군은 [[fundamental-group-of-a-wedge-of-circles|원 n개의 쐐기공간의 기본군]]의 (4)의 $a_1$, $a_2$를 자유 기저로 갖고, 같은 항목의 (6)에 의해 $a_1a_2 \ne a_2a_1$입니다. $a_1a_2a_1^{-1}a_2^{-1}$은 기본군의 항등원이 아니지만 $\chi$에서의 값은 $0$입니다. 이 닫힌 경로는 한 점으로 줄일 수 없지만 어떤 $2$-사슬의 경계와 같은 류입니다.
:::

## 확인 질문

:::check[두 번 도는 경로]
$\mathbb{T}$에서 $\hat\eta_2 - 2\hat\eta_1$은 $0$입니까, $B_1(\mathbb{T})$에 듭니까?

---

$0$은 아닙니다. $\hat\eta_2$와 $\hat\eta_1$은 서로 다른 특이 단체이기 때문입니다. $\eta_2 = \eta_1 \ast \eta_1$이므로 (1)의 (iii)에 의해 $B_1(\mathbb{T})$에는 듭니다. 경계가 이것의 $-1$배인 $2$-단체는 $\eta_2 \circ [0, \tfrac{1}{2}, 1]$입니다.
:::

:::check[아벨화가 자명한 군]
$X$가 경로연결이고 $H_1(X) = \{0\}$이면 $X$는 단일연결입니까?

---

이 정리만으로는 그렇게 말할 수 없습니다. (2)가 주는 것은 $\pi_1(X, x_0) = \langle \operatorname{Comm}(\pi_1(X, x_0)) \rangle$까지입니다. 자명군이 아니면서 자신의 교환자 부분군과 같은 군이 있으므로, 기본군이 그런 군이면 $H_1$만 보아서는 구별되지 않습니다.
:::
