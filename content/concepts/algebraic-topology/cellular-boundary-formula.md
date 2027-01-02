---
title: 세포 경계 공식
title_en: The Cellular Boundary Formula
aliases: [세포 경계의 계수, 세포를 짜부라뜨리기, cellular boundary formula, incidence number]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10", "57Q05"]
level: grad
summary: 세포 경계 사상의 행렬을 붙임 사상에서 읽는 공식을 증명한다. 2차 이상에서는 한 세포만 남기고 나머지를 한 점으로 뭉갠 구면 사이 사상의 사상도가 계수이고, 1차에서는 끝점에서 시작점을 뺀 것이며, 2차에서는 둘레를 따라가며 지나는 1-세포를 방향에 따라 세면 된다.
requires: [module, finite-cw-complex, homology-of-skeleta, cellular-homology, singular-homology-of-sphere-maps, degree-of-a-sphere-map, relative-singular-homology, singular-homology-of-balls-and-spheres, singular-homology, singular-simplex-and-chain-complex, first-singular-homology-and-fundamental-group, path-homotopy, homotopy-invariance-of-singular-homology, continuous-path]
sources:
  - ref: chen-napkin
    loc: "Bonus: Cellular homology 장, The cellular boundary formula 절, tex/homology/cellular.tex:431–562"
    checked: original
    note: "출처는 (2)와 (3)을 증명 없이 진술하고 원환면에서 쓴다. 이 항목은 생성원의 부호를 맞춘 접기로 뭉개는 함수를 정해 증명한다. 예시 '원환면'은 출처의 'Cellular homology of a torus' 예와 같은 대상과 결과이다."
  - ref: miller-devalapurkar-algebraic-topology
    loc: "16 Homology of CW-complexes, p. 43; 17 Real projective space, pp. 44–46"
    checked: original
    note: "경계 사상을 붙임 사상과 뭉개는 사상의 합성으로 보는 설명이 사영공간의 계산 안에 있고, 46쪽 끝에서 일반적인 꼴로 다시 적는다. 43쪽은 붙임 사상의 상에서 X_{n−2}를 뭉개는 것으로 경계 사상을 끌어들인다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $k \ge 1$은 정수이다. $X$는 [[finite-cw-complex|유한 CW 복합체]]이고 $\Phi_j$는 그 특성 사상, $\mathsf{e}_j$는 세포, $X_k$는 $k$-뼈대이다. 접기 $\bar\psi_k$와 세포의 류 $[\mathsf{e}_j]$는 [[homology-of-skeleta|뼈대의 상대 호몰로지]]의 것, $C^{\mathrm{cell}}_k(X; R)$와 $d_k$는 [[cellular-homology|세포 호몰로지]]의 것, $\zeta_k$와 $\omega_k$는 [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 것이다. 사상도는 [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]이다.

**세포 하나만 남기기.** $k \ge 2$이고 $\mathsf{e}_i$가 $(k - 1)$-세포라 하자. $x \in \mathring{\mathbb{B}}^{k-1}$이면 $\kappa_i(\Phi_i(x)) = \bar\psi_{k-1}(x)$이고, $\mathsf{e}_i$ 밖의 모든 점에서 값이 $e_k$인 함수를
$$
\kappa_i : X_{k-1} \to \mathbb{S}^{k-1}
$$
로 쓴다. $\mathsf{e}_j$가 $k$-세포이면 $\mathbb{S}^{k-1}$에서 $\kappa_i \circ \Phi_j$의 사상도를 $a_{ij}$로 쓴다.

다음이 성립한다.

1. (뭉개는 함수) $\kappa_i$는 연속이다. $(k-1)$-세포 $\mathsf{e}_l$에 대하여 $H_{k-1}(\mathbb{S}^{k-1}, \{e_k\}; R)$에서 $l = i$이면 $(\kappa_i)_*[\mathsf{e}_l] = q_*\zeta_{k-1}$이고, $l \ne i$이면 $(\kappa_i)_*[\mathsf{e}_l] = 0$이다.
2. (경계 공식) $k \ge 2$이고 $\mathsf{e}_j$가 $k$-세포이면
   $$
   d_k[\mathsf{e}_j] = \sum_i a_{ij}\,[\mathsf{e}_i]
   $$
   이다. $i$는 $(k - 1)$-세포의 번호 전체를 움직인다.
3. ($1$-세포) $\mathsf{e}_j$가 $1$-세포이면 $d_1[\mathsf{e}_j] = [\Phi_j(1)] - [\Phi_j(-1)]$이다.
4. (다 덮지 않는 세포) $k \ge 2$이고 $\Phi_j(\mathbb{S}^{k-1})$이 $\mathsf{e}_i$를 품지 않으면 $a_{ij} = 0$이다. 특히 $\Phi_j(\mathbb{S}^{k-1}) \subseteq X_{k-2}$이면 $d_k[\mathsf{e}_j] = 0$이다.
5. ($2$-세포의 둘레 읽기) $\mathsf{e}_j$가 $2$-세포이고 $s_* \in \mathbb{R}$이며
   $$
   \begin{aligned}
   c(s) = \Phi_j\bigl(&\cos 2\pi(s_* + s), \\
   &\sin 2\pi(s_* + s)\bigr)
   \end{aligned}
   $$
   라 하자. $0 = s_0 < s_1 < \dots < s_m = 1$이고 $1 \le r \le m$인 $r$마다 다음 셋 가운데 하나가 성립한다고 하자.
   - (가) $[s_{r-1}, s_r]$에서 $c$의 값이 $X_0$에 든다. 이때 $D_r = 0$으로 둔다.
   - (나) $\theta(s_{r-1}) = -1$, $\theta(s_r) = 1$인 연속함수 $\theta : [s_{r-1}, s_r] \to [-1, 1]$과 $1$-세포 $\mathsf{e}_i$가 있어 이 구간에서 $c = \Phi_i \circ \theta$이다. 이때 $D_r = [\mathsf{e}_i]$로 둔다.
   - (다) $\theta(s_{r-1}) = 1$, $\theta(s_r) = -1$인 연속함수 $\theta$로 (나)와 같다. 이때 $D_r = -[\mathsf{e}_i]$로 둔다.

   그러면 $d_2[\mathsf{e}_j] = D_1 + \cdots + D_m$이다.
6. (부분 복합체를 지울 때) $A$가 $X$의 부분 복합체이면 $C^{\mathrm{cell}}(X, A; R)$의 $d_k$는 (2)와 (3)의 식에서 $A$에 드는 세포의 류를 $0$으로 둔 것이다.
:::

:::english
Let $R$ be a commutative ring with identity, $k \ge 1$ an integer, and $X$ a finite CW complex with characteristic maps $\Phi_j$, cells $\mathsf{e}_j$ and skeleta $X_k$. The foldings $\bar\psi_k$, the classes $[\mathsf{e}_j]$, the modules $C^{\mathrm{cell}}_k(X; R)$ with $d_k$, and the standard generators $\zeta_k$, $\omega_k$ are as before.

**Keeping one cell.** For $k \ge 2$ and a $(k-1)$-cell $\mathsf{e}_i$ let $\kappa_i : X_{k-1} \to \mathbb{S}^{k-1}$ be the function with $\kappa_i(\Phi_i(x)) = \bar\psi_{k-1}(x)$ for $x \in \mathring{\mathbb{B}}^{k-1}$ and with value $e_k$ outside $\mathsf{e}_i$. For a $k$-cell $\mathsf{e}_j$ let $a_{ij}$ be the degree of $\kappa_i \circ \Phi_j$ on $\mathbb{S}^{k-1}$.

The following hold.

1. (The collapsing map) $\kappa_i$ is continuous. For a $(k-1)$-cell $\mathsf{e}_l$ we have, in $H_{k-1}(\mathbb{S}^{k-1}, \{e_k\}; R)$, $(\kappa_i)_*[\mathsf{e}_l] = q_*\zeta_{k-1}$ if $l = i$, and $(\kappa_i)_*[\mathsf{e}_l] = 0$ if $l \ne i$.
2. (Boundary formula) If $k \ge 2$ and $\mathsf{e}_j$ is a $k$-cell, then $d_k[\mathsf{e}_j] = \sum_i a_{ij}[\mathsf{e}_i]$, where $i$ runs over all $(k-1)$-cells.
3. ($1$-cells) If $\mathsf{e}_j$ is a $1$-cell, then $d_1[\mathsf{e}_j] = [\Phi_j(1)] - [\Phi_j(-1)]$.
4. (Cells not covered) If $k \ge 2$ and $\Phi_j(\mathbb{S}^{k-1})$ does not contain $\mathsf{e}_i$, then $a_{ij} = 0$. In particular $d_k[\mathsf{e}_j] = 0$ if $\Phi_j(\mathbb{S}^{k-1}) \subseteq X_{k-2}$.
5. (Reading the boundary of a $2$-cell) Let $\mathsf{e}_j$ be a $2$-cell, $s_* \in \mathbb{R}$ and $c(s) = \Phi_j(\cos 2\pi(s_* + s), \sin 2\pi(s_* + s))$. Let $0 = s_0 < s_1 < \dots < s_m = 1$ and suppose that for each $r$ with $1 \le r \le m$ one of the following holds.
   - (a) $c$ takes values in $X_0$ on $[s_{r-1}, s_r]$. Put $D_r = 0$.
   - (b) $c = \Phi_i \circ \theta$ on $[s_{r-1}, s_r]$ for a $1$-cell $\mathsf{e}_i$ and a continuous $\theta : [s_{r-1}, s_r] \to [-1, 1]$ with $\theta(s_{r-1}) = -1$ and $\theta(s_r) = 1$. Put $D_r = [\mathsf{e}_i]$.
   - (c) As in (b), but with $\theta(s_{r-1}) = 1$ and $\theta(s_r) = -1$. Put $D_r = -[\mathsf{e}_i]$.

   Then $d_2[\mathsf{e}_j] = D_1 + \cdots + D_m$.
6. (Removing a subcomplex) If $A$ is a subcomplex of $X$, the map $d_k$ of $C^{\mathrm{cell}}(X, A; R)$ is given by the formulas in (2) and (3) with the classes of the cells in $A$ set to $0$.
:::

## 직관

$k$-세포의 경계는 그 둘레 $\mathbb{S}^{k-1}$을 $(k - 1)$-뼈대에 붙인 것입니다. 이것을 $(k - 1)$-세포의 일차결합으로 쓸 때 $\mathsf{e}_i$의 계수는 "둘레가 $\mathsf{e}_i$를 몇 번 덮는가"입니다. 방향이 반대이면 빼고 셉니다. 이 횟수를 재려면 $\mathsf{e}_i$만 남기고 나머지를 모두 한 점으로 뭉개면 됩니다. 그러면 남는 것은 구면 하나이고, 둘레에서 이 구면으로 가는 함수의 사상도가 그 횟수입니다.

덮는 방향은 특성 사상이 정합니다. $\mathsf{e}_i$의 특성 사상을 뒤집으면 $[\mathsf{e}_i]$의 부호가 바뀌고 $a_{ij}$의 부호도 따라 바뀌므로 합은 그대로입니다. 공식에 쓰는 접기가 표준 생성원을 표준 생성원으로 보내도록 맞추어 두었기 때문에 차원마다 부호를 더 붙일 필요가 없습니다.

(5)는 이것을 $2$-세포에서 손으로 읽는 법입니다. 원판의 둘레를 시계 반대 방향으로 한 바퀴 돌면서, $1$-세포를 $-1$쪽에서 $1$쪽으로 지나면 더하고 거꾸로 지나면 뺍니다. 지나는 순서는 잊어버립니다. 순서까지 기억하는 것은 기본군입니다([[attaching-a-disk|원판을 붙인 공간]]).

## 증명

:::idea
$d_k[\mathsf{e}_j]$는 표준 생성원 $\zeta_{k-1}$을 붙임 사상으로 옮긴 류이다. 그것을 기저로 쓴 계수를 $\kappa_i$로 하나씩 꺼낸다.
:::

:::hint
$d_k[\mathsf{e}_j] = \sum_i b_i[\mathsf{e}_i]$로 쓰고 두 쪽에 $(\kappa_i)_*$를 씌워 보십시오.
:::

:::hint
(5)에서는 $\mathbb{S}^1$을 한 바퀴 도는 $1$-단체를 호 $m$개로 나누십시오. 나눈 것과 원래 것은 경계만큼 다릅니다.
:::

:::proof
계수 $R$를 적지 않는다. $\mathbb{S}^{k-1}$로 제한한 $\Phi_j$를 $\varphi_j : \mathbb{S}^{k-1} \to X_{k-1}$로 쓴다.

**(1).** $X_{k-1}$은 그 세포의 특성 사상으로 유한 CW 복합체이다(유한 CW 복합체의 (2)). $\Phi_i(\mathbb{S}^{k-2}) \subseteq X_{k-2}$이고 $\bar\psi_{k-1}$은 $\mathbb{S}^{k-2}$에서 값이 $e_k$이므로 $\mathbb{B}^{k-1}$ 전체에서 $\kappa_i \circ \Phi_i = \bar\psi_{k-1}$이다. $\mathsf{e}_i$가 아닌 $X_{k-1}$의 세포 $\mathsf{e}_l$에서는 $\Phi_l$의 상이 $\mathsf{e}_l$과 차원이 더 작은 세포들에 들어 $\mathsf{e}_i$와 만나지 않으므로 $\kappa_i \circ \Phi_l$은 값이 $e_k$인 상수함수이다. 모두 연속이므로 유한 CW 복합체의 (1)의 (ii)에 의해 $\kappa_i$는 연속이다.

$\kappa_i(X_{k-2}) \subseteq \{e_k\}$이므로 $\kappa_i$는 쌍의 사상 $(X_{k-1}, X_{k-2}) \to (\mathbb{S}^{k-1}, \{e_k\})$이다. $(\kappa_i)_*[\mathsf{e}_i] = (\kappa_i \circ \Phi_i)_*\omega_{k-1} = (\bar\psi_{k-1})_*\omega_{k-1} = q_*\zeta_{k-1}$이다(뼈대의 상대 호몰로지의 (1)). $l \ne i$이면 $(\kappa_i \circ \Phi_l)_*$는 $H_{k-1}(\{e_k\}, \{e_k\})$를 거치고 이것은 영가군이므로 값이 $0$이다.

**(2).** $d_k[c] = [\partial c]$이고 [[relative-singular-homology|상대 특이 호몰로지]]의 (3)의 (ii)에 의해 연결 준동형은 $\Phi_j$와 맞바뀐다. $\delta_k\omega_k = \zeta_{k-1}$이므로 $d_k[\mathsf{e}_j]$는 $(\varphi_j)_*\zeta_{k-1} \in H_{k-1}(X_{k-1})$의 $H_{k-1}(X_{k-1}, X_{k-2})$에서의 상이다. 이것을 $\sum_l b_l[\mathsf{e}_l]$($b_l \in R$)로 쓰고 $(\kappa_i)_*$를 씌우면, (1)에 의해 오른쪽은 $b_i\,q_*\zeta_{k-1}$이 되고 왼쪽은
$$
\begin{aligned}
q_*(\kappa_i \circ \varphi_j)_*\zeta_{k-1} &= q_*(a_{ij} \cdot \zeta_{k-1}) \\
&= a_{ij} \cdot q_*\zeta_{k-1}
\end{aligned}
$$
이 된다(사상도와 특이 호몰로지의 (2). $k - 1 \ge 1$이다). $q_*$는 단사이고 $r$을 $r\zeta_{k-1}$로 보내는 함수도 단사이므로 $b_i$는 $R$에서 정수 $a_{ij}$의 상이다.

**(3).** $\omega_1$은 $\lambda(t) = t_1 - t_0$의 류이고 $\delta_1\omega_1 = [1] - [-1]$이므로([[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 (4)의 (iii)) $\Phi_j$로 옮기면 된다.

**(4).** $\mathsf{e}_i$의 점 $\Phi_i(x)$가 $\Phi_j(\mathbb{S}^{k-1})$에 들지 않으면, $\bar\psi_{k-1}$이 $\mathring{\mathbb{B}}^{k-1}$에서 단사이고 그 값이 $e_k$가 아니므로 $\bar\psi_{k-1}(x)$는 $\kappa_i \circ \varphi_j$의 값이 아니다. 전사가 아닌 함수의 사상도는 $0$이다(구면 사이 사상의 사상도의 (3)). $(k - 1)$-세포는 $X_{k-2}$와 만나지 않으므로 둘째 말이 나온다.

**(5).** 세포 호몰로지의 (5)에 의해 계수가 $\mathbb{Z}$일 때만 보이면 된다. $\gamma_*(s) = (\cos 2\pi(s_* + s), \sin 2\pi(s_* + s))$라 하면 $\gamma_*$는 뼈대의 상대 호몰로지의 (1)의 (i)의 $\gamma$에 회전을 이은 것이고, 회전은 항등함수와 호모토픽하므로([[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (2)) $\zeta_1 = [\hat\gamma_*]$이다. $\gamma_*$를 $[s_{r-1}, s_r]$로 제한하고 구간을 $[0, 1]$로 늘인 경로를 $\gamma_r$이라 하자. $\gamma_*$는 $\gamma_1, \dots, \gamma_m$을 차례로 이은 경로와 매개변수만 다르므로 경로 호모토픽이고, [[first-singular-homology-and-fundamental-group|1차 특이 호몰로지와 기본군]]의 (1)의 (ii), (iii)에 의해 $\hat\gamma_* - (\hat\gamma_1 + \cdots + \hat\gamma_m)$은 $\mathbb{S}^1$의 경계이다.

$\varphi_j$로 옮기자. $c_r = \varphi_j \circ \gamma_r$는 $c$를 $[s_{r-1}, s_r]$로 제한한 것이고, 세 경우 모두 그 끝점은 $X_0$의 점이다. 따라서 $\hat c_r$는 $(X_1, X_0)$의 상대 순환이고
$$
d_2[\mathsf{e}_j] = [\hat c_1] + \cdots + [\hat c_m]
$$
이다. 이제 $[\hat c_r] = D_r$임을 보인다. (가)이면 $\hat c_r$는 $X_0$의 단체이므로 $[\hat c_r] = 0$이다. (나)이면 $c_r = \Phi_i \circ \theta_r$이고 $\theta_r$은 $-1$에서 $1$로 가는 $[-1, 1]$의 경로이므로 $\ell(s) = 2s - 1$과 경로 호모토픽이다([[path-homotopy|경로 호모토피]]의 (2)). $\hat\ell = \lambda$이므로 $\hat c_r$와 $(\Phi_i)_\sharp\lambda$는 $X_1$의 경계만큼 다르고, $[\hat c_r] = (\Phi_i)_*\omega_1 = [\mathsf{e}_i]$이다. (다)이면 $c_r$를 거꾸로 가는 경로가 (나)의 꼴이므로 1차 특이 호몰로지와 기본군의 (1)의 (iv)에 의해 $[\hat c_r] = -[\mathsf{e}_i]$이다.

**(6).** 항등함수는 $(X, \emptyset)$에서 $(X, A)$로 가는 뼈대를 지키는 사상이므로, 세포 호몰로지의 (3)에 의해 사슬 사상 $C^{\mathrm{cell}}(X) \to C^{\mathrm{cell}}(X, A)$를 준다. 이것은 $A$에 들지 않는 세포의 류를 그대로 보내고, $A$에 드는 세포의 류는 $A$의 사슬로 나타나므로 $0$으로 보낸다.
:::

## 예시와 반례

:::example[원환면]
$\mathbb{S}^1$에 $0$-세포 $e_2$와 특성 사상 $\psi_1$의 $1$-세포를 주고 $X = \mathbb{S}^1 \times \mathbb{S}^1$의 곱 구조를 씁시다. $1$-세포는 $x$를 $(\psi_1(x), e_2)$로 보내는 $\mathsf{e}_1$과 $y$를 $(e_2, \psi_1(y))$로 보내는 $\mathsf{e}_2$이고, $2$-세포의 특성 사상은 원판을 정사각형 $[-1, 1]^2$으로 펴고 $(\psi_1(x), \psi_1(y))$로 보내는 것입니다. 왼쪽 아래 꼭짓점 $(-1, -1)$에 가는 점에서 시작해 둘레를 시계 반대 방향으로 돌면 아래 변에서 $[\mathsf{e}_1]$, 오른쪽 변에서 $[\mathsf{e}_2]$, 위 변에서 $-[\mathsf{e}_1]$, 왼쪽 변에서 $-[\mathsf{e}_2]$를 얻습니다. (5)에 의해 $d_2 = 0$이고 $0$-세포가 하나이므로 (3)에 의해 $d_1 = 0$입니다. 따라서 $H_0 \cong R$, $H_1 \cong R^2$, $H_2 \cong R$입니다.
:::

:::example[삼각형 하나]
꼭짓점이 셋인 삼각형의 둘레를 $1$-세포 셋으로, 안쪽을 $2$-세포로 보고 $1$-세포의 특성 사상을 번호가 작은 꼭짓점에서 큰 꼭짓점으로 향하게 합시다. 꼭짓점 $0$, $1$, $2$가 시계 반대 방향으로 놓이고 $2$-세포의 특성 사상이 둘레를 그 방향으로 한 바퀴 돌면 둘레는 $01$을 앞으로, $12$를 앞으로, $02$를 거꾸로 지나므로 $d_2[\mathsf{e}] = [\mathsf{e}_{01}] + [\mathsf{e}_{12}] - [\mathsf{e}_{02}]$입니다. 단체의 경계 $[1, 2] - [0, 2] + [0, 1]$과 같은 식입니다.
:::

:::counterexample[다 덮어도 계수가 0일 수 있다]
(4)의 역은 성립하지 않습니다. 점 하나와 $1$-세포 $\mathsf{e}_1$로 된 $\mathbb{S}^1$에 둘레가 $\mathsf{e}_1$을 앞으로 한 번, 거꾸로 한 번 지나는 $2$-세포를 붙이면 둘레는 $\mathsf{e}_1$의 모든 점을 덮지만 $d_2 = [\mathsf{e}_1] - [\mathsf{e}_1] = 0$입니다.
:::

## 확인 질문

:::check[두 번 감아 붙인 원판]
$\mathbb{S}^1$에 $2$-세포를 둘레가 $1$-세포를 앞으로 두 번 지나게 붙인 공간의 $H_1$과 $H_2$를 $\mathbb{Z}$ 계수와 $\mathbb{Z}_2$ 계수로 구하십시오.

---

$d_1 = 0$이고 $d_2[\mathsf{e}] = 2[\mathsf{e}_1]$입니다. $\mathbb{Z}$ 계수에서는 $H_1 \cong \mathbb{Z}_2$이고 $d_2$가 단사이므로 $H_2$는 영가군입니다. $\mathbb{Z}_2$ 계수에서는 $2 = 0$이어서 $d_2 = 0$이고 $H_1 \cong \mathbb{Z}_2$, $H_2 \cong \mathbb{Z}_2$입니다.
:::

:::check[붙임 사상을 바꾸어도 같은 경우]
$k \ge 2$이고 두 붙임 사상 $\varphi, \varphi' : \mathbb{S}^{k-1} \to X_{k-1}$이 호모토픽하면 두 $k$-세포의 경계는 어떻게 됩니까?

---

같습니다. $\kappa_i \circ \varphi$와 $\kappa_i \circ \varphi'$이 호모토픽하므로 사상도가 같고, (2)의 계수가 모두 같습니다.
:::
