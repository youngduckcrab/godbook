---
title: 경로 성분과 0차 특이 호몰로지
title_en: Path Components and Zeroth Singular Homology
aliases: [0차 특이 호몰로지, 경로 성분마다의 호몰로지, zeroth singular homology, homology and path components]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10"]
level: grad
summary: 0차 특이 호몰로지는 경로 성분의 집합 위의 자유 가군과 동형이고, 이 동형은 대표를 고르지 않고 정해진다. 공간의 경로 성분이 아무리 많아도 순환과 경계는 경로 성분마다 따로 볼 수 있으며, 성분이 유한 개이면 호몰로지는 성분들의 호몰로지의 직합이다.
requires: [module, singular-simplex-and-chain-complex, singular-homology, path-component, path-connected-space, free-module-on-a-set, first-isomorphism-theorem-for-modules, continuity-of-maps-into-rn, topologists-sine-curve, sine-curve-is-not-path-connected]
sources:
  - ref: chen-napkin
    loc: "Singular homology 장, The singular homology groups 절, Example [The zeroth homology group]과 Proposition [Homology groups split into path-connected components], tex/homology/singular.tex:214–240; Excision and relative homology 장, A few harder problems to think about 절, tex/homology/excision.tex:509–527"
    checked: original
    note: "출처는 0차의 경우를 예로 설명하고, 호몰로지가 경로 성분의 것의 직합이라는 명제는 증명 없이 적는다. 예시 '유리수의 공간'의 0차 호몰로지는 excision.tex:509–527 의 문제의 풀이에서도 쓴다."
  - ref: isabelle-hol-homology
    loc: "Homology_Groups.thy:1612 (iso_integer_zeroth_homology_group), 1708 (zeroth_homology_group), 1338 (homology_additivity_axiom_gen), 1739 (isomorphic_homology_imp_path_components)"
    checked: original
    note: "1708 행은 0차 호몰로지가 경로 성분의 집합 위의 자유 아벨군과 동형이라는 것이고, 가법성(1338 행)에서 얻는다. 이 항목의 (1)은 점을 그 경로 성분으로 보내는 함수에서 바로 만든 준동형의 핵을 계산한다. 1739 행은 0차 호몰로지가 동형이면 경로 성분의 개수도 같다는 것이다."
  - ref: miller-devalapurkar-algebraic-topology
    loc: "5 Homotopy, star-shaped regions, p. 13"
    checked: original
    note: "출처의 이 부분은 점들의 형식적인 일차결합이 모두 0-순환이고 계수의 합이 첨가 사상이라는 것까지 적는다. (3)에서 쓰는 사실이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$는 정수이며 $X$, $Y$는 위상공간이다. 특이 사슬과 $f_\sharp$, 연속 경로 $\gamma$가 주는 $1$-단체 $\hat\gamma$는 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이고, $H_p(X; R)$, $\tilde{H}_p(X; R)$, $\varepsilon$, $f_*$는 [[singular-homology|특이 호몰로지]]의 것이다. 경로 성분은 [[path-component|경로 성분]]의 것, 경로연결은 [[path-connected-space|경로연결 공간]]의 것이다. $R^{(S)}$, $e_s$, $h_\sharp$은 [[free-module-on-a-set|집합 위의 자유 가군]]의 것이다.

$X$의 경로 성분 전체의 집합을 $\pi_0(X)$로 쓴다. $X$의 점 $x$를 포함하는 경로 성분을 $\kappa_X(x)$로 써서 함수 $\kappa_X : X \to \pi_0(X)$를 정한다. $f : X \to Y$가 연속이면, $P \in \pi_0(X)$를 $f(P)$를 품는 $Y$의 경로 성분으로 보내는 함수를 $\pi_0(f) : \pi_0(X) \to \pi_0(Y)$로 쓴다.

**성분의 사슬.** $c \in C_p(X; R)$이고 $P \in \pi_0(X)$이면, $c$에서 $\sigma(\Delta^p) \subseteq P$인 단체 $\sigma$의 항만 남긴 사슬을 $c_P \in C_p(P; R)$로 쓴다.

다음이 성립한다.

1. ($0$차) $\kappa_X$가 주는 준동형 $C_0(X; R) \to R^{(\pi_0(X))}$, 곧 점 $x$를 $e_{\kappa_X(x)}$로 보내는 $R$-준동형은 전사이고 그 핵은 $B_0(X; R)$이다. 따라서 이것은 동형사상
   $$
   \bar\kappa_X : H_0(X; R) \to R^{(\pi_0(X))}
   $$
   를 유도하고, 모든 $x \in X$에서 $\bar\kappa_X([x]) = e_{\kappa_X(x)}$이다.
2. (자연성) $f : X \to Y$가 연속이면 $\bar\kappa_Y \circ f_* = \pi_0(f)_\sharp \circ \bar\kappa_X$이다.
3. (경로연결) $X \ne \emptyset$이라 하자. 다음 셋은 서로 같은 말이다.
   - (i) $X$는 경로연결이다.
   - (ii) $\varepsilon$이 유도하는 $H_0(X; R) \to R$는 동형사상이다.
   - (iii) $\tilde{H}_0(X; R)$는 영가군이다.
4. (성분마다 보기) $c \in C_p(X; R)$이면 $c_P \ne 0$인 $P \in \pi_0(X)$는 유한 개이고 $c$는 그런 $c_P$의 합이며, 모든 $P$에서 $\partial(c_P) = (\partial c)_P$이다. 따라서 다음이 성립한다.
   - (i) $c$가 순환인 것은 정확히 모든 $c_P$가 순환일 때이다. $c \in B_p(X; R)$인 것은 정확히 모든 $P$에서 $c_P \in B_p(P; R)$일 때이다.
   - (ii) $P \in \pi_0(X)$이면 포함함수 $P \to X$가 유도하는 $H_p(P; R) \to H_p(X; R)$는 단사이다.
   - (iii) $m \ge 1$이고 $P_1, \dots, P_m$이 $X$의 서로 다른 경로 성분 전체이며 $i_k : P_k \to X$가 포함함수이면, $(\xi_1, \dots, \xi_m)$을 $\sum_{k=1}^{m} (i_k)_*\xi_k$로 보내는
     $$
     \bigoplus_{k=1}^{m} H_p(P_k; R) \to H_p(X; R)
     $$
     는 동형사상이다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$ an integer and $X$, $Y$ topological spaces.

Write $\pi_0(X)$ for the set of path components of $X$, and $\kappa_X(x)$ for the path component containing the point $x$ of $X$; this defines a map $\kappa_X : X \to \pi_0(X)$. For continuous $f : X \to Y$ let $\pi_0(f) : \pi_0(X) \to \pi_0(Y)$ send $P$ to the path component of $Y$ containing $f(P)$.

**The part of a chain in a component.** For $c \in C_p(X; R)$ and $P \in \pi_0(X)$ let $c_P \in C_p(P; R)$ be the chain obtained from $c$ by keeping only the terms of the simplices $\sigma$ with $\sigma(\Delta^p) \subseteq P$.

The following hold.

1. (Degree $0$) The homomorphism $C_0(X; R) \to R^{(\pi_0(X))}$ given by $\kappa_X$, that is, the $R$-homomorphism sending a point $x$ to $e_{\kappa_X(x)}$, is surjective with kernel $B_0(X; R)$. Hence it induces an isomorphism $\bar\kappa_X : H_0(X; R) \to R^{(\pi_0(X))}$, and $\bar\kappa_X([x]) = e_{\kappa_X(x)}$ for all $x \in X$.
2. (Naturality) If $f : X \to Y$ is continuous, then $\bar\kappa_Y \circ f_* = \pi_0(f)_\sharp \circ \bar\kappa_X$.
3. (Path-connected spaces) Let $X \ne \emptyset$. The following three are equivalent.
   - (i) $X$ is path-connected.
   - (ii) The map $H_0(X; R) \to R$ induced by $\varepsilon$ is an isomorphism.
   - (iii) $\tilde{H}_0(X; R)$ is zero.
4. (Component by component) If $c \in C_p(X; R)$, then only finitely many $P \in \pi_0(X)$ have $c_P \ne 0$, $c$ is the sum of these $c_P$, and $\partial(c_P) = (\partial c)_P$ for every $P$. Hence the following hold.
   - (i) $c$ is a cycle exactly when every $c_P$ is a cycle. $c \in B_p(X; R)$ exactly when $c_P \in B_p(P; R)$ for every $P$.
   - (ii) For $P \in \pi_0(X)$ the map $H_p(P; R) \to H_p(X; R)$ induced by the inclusion $P \to X$ is injective.
   - (iii) If $m \ge 1$, $P_1, \dots, P_m$ are all the distinct path components of $X$ and $i_k : P_k \to X$ are the inclusions, then the map $\bigoplus_{k=1}^{m} H_p(P_k; R) \to H_p(X; R)$ sending $(\xi_1, \dots, \xi_m)$ to $\sum_{k=1}^{m} (i_k)_*\xi_k$ is an isomorphism.
:::

## 직관

점은 모두 $0$-순환입니다. 두 점이 경로로 이어지면 그 경로가 두 점의 차이를 경계로 만들므로 같은 류가 됩니다. 이어지지 않으면 같아질 방법이 없습니다. 그래서 $H_0$은 경로로 이어진 덩어리마다 계수 하나를 적는 장부입니다. 점에 적힌 계수를 덩어리마다 더한 것이 그 장부의 숫자입니다.

단체 호몰로지에서도 $0$차 호몰로지는 연결 성분을 셌습니다. 그때는 성분이 늘 유한 개였지만, 여기서는 성분이 무한히 많을 수 있습니다. 성분마다 대표점을 하나씩 고르면 기저를 얻겠지만 그러려면 무한히 많은 것을 한꺼번에 골라야 합니다. (1)은 점을 성분으로 보내는 함수를 쓰므로 고를 것이 없습니다. 사슬 하나를 다루는 동안에만 유한 개의 점과 경로를 고릅니다.

높은 차수에서도 단체의 상은 경로로 이어져 있어서 한 성분을 벗어나지 못합니다. 그래서 공간의 호몰로지를 구할 때는 경로연결인 공간만 생각하면 됩니다.

## 증명

:::idea
$0$-사슬이 핵에 들면 성분마다 계수의 합이 $0$이다. 그런 사슬은 한 성분 안에서 기준점 하나와의 차이들로 적을 수 있고, 차이는 경로의 경계이다. 나머지는 단체의 상이 한 경로 성분에 든다는 것에서 나온다.
:::

:::hint
$n_1 + \cdots + n_k = 0$이면 $n_1x_1 + \cdots + n_kx_k$를 $x_i - x_1$들로 적을 수 있습니까?
:::

:::hint
$\sigma(\Delta^p)$의 두 점은 $X$의 경로로 이어집니까? 그러면 $\sigma$의 면은 어느 성분에 듭니까?
:::

:::proof
**(1).** $\kappa_X$가 주는 준동형을 $q$라 하자. 모든 경로 성분은 공집합이 아니므로 $\kappa_X$는 전사이고 $q$도 전사이다.

$\sigma \in \operatorname{Sing}_1(X)$이면 특이 단체와 특이 사슬 복합체의 (6)에 의해 $\sigma = \hat\gamma$인 연속 경로 $\gamma$가 있고 $\partial\sigma = \gamma(1) - \gamma(0)$이다. 경로 성분의 (2)에 의해 두 점의 경로 성분은 같으므로 $q(\partial\sigma) = 0$이다. 그러므로 $B_0(X; R) \subseteq \operatorname{Ker} q$이다.

$c \in \operatorname{Ker} q$라 하고 $S$를 $c$의 받침인 유한집합이라 하자. $c = \sum_{x \in S} r_x x$로 쓴다. $S$와 만나는 경로 성분 $P$마다 $q(c)$의 $P$에서의 값이 $0$이므로 $\sum_{x \in S \cap P} r_x = 0$이다. 그런 $P$는 유한 개이므로 각각에서 점 $x_P \in S \cap P$를 하나씩 고르고, $x \in S \cap P$마다 $x_P$에서 $x$로 가는 연속 경로 $\gamma_x$를 하나씩 고른다. 모두 유한 번의 고르기이다. 그러면
$$
\begin{aligned}
&\partial \sum_{x \in S} r_x \hat\gamma_x \\
&= \sum_P \sum_{x \in S \cap P} r_x (x - x_P) \\
&= c - \sum_P \Bigl(\sum_{x \in S \cap P} r_x\Bigr) x_P \\
&= c
\end{aligned}
$$
이므로 $c \in B_0(X; R)$이다. $H_0(X; R) = C_0(X; R)/B_0(X; R)$이므로 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]에 의해 $\bar\kappa_X$는 동형사상이다.

**(2).** 경로 성분의 (10)에 의해 $\pi_0(f)$는 뜻이 있고 $\pi_0(f)(\kappa_X(x)) = \kappa_Y(f(x))$이다. 두 쪽은 $[x]$에서 모두 $e_{\kappa_Y(f(x))}$이고, $[x]$들은 $H_0(X; R)$를 생성하므로 두 준동형은 같다.

**(3).** 특이 호몰로지의 (4)에 의해 $\varepsilon$이 유도하는 준동형은 전사이고 핵이 $\tilde{H}_0(X; R)$이므로 (ii)와 (iii)은 같은 말이다. $X$가 경로연결이면 경로 성분의 (7)에 의해 $\pi_0(X) = \{X\}$이다. $c$의 계수의 합이 $0$이면 $q(c) = 0$이므로 (1)에 의해 $c \in B_0(X; R)$이고, (iii)이 성립한다. 경로연결이 아니면 경로 성분이 다른 두 점 $x$, $y$가 있다. $[x] - [y] \in \tilde{H}_0(X; R)$이고 $\bar\kappa_X([x] - [y]) = e_{\kappa_X(x)} - e_{\kappa_X(y)} \ne 0$이므로 (iii)이 성립하지 않는다.

**(4).** $\Delta^p$는 공집합이 아니고 볼록이므로, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (ii)에 의해 두 점을 잇는 선분을 따라가는 연속 경로가 그 안에 있다. 따라서 $\sigma \in \operatorname{Sing}_p(X)$의 상은 공집합이 아닌 경로연결 부분집합이고, 경로 성분의 (3), (5)에 의해 정확히 한 경로 성분에 든다. 그러므로 $c$의 유한 개의 항이 경로 성분마다 나뉘어 $c$는 $0$이 아닌 $c_P$들의 합이다. $\sigma(\Delta^p) \subseteq P$이면 $\sigma$의 모든 면의 상도 $P$에 들고, $\sigma(\Delta^p)$가 다른 성분에 들면 면의 상도 그 성분에 든다. 그러므로 $\partial(c_P) = (\partial c)_P$이다.

(i) $\partial c = 0$인 것은 모든 $P$에서 $(\partial c)_P = 0$인 것과 같다. $c = \partial d$이면 $c_P = \partial(d_P)$이고 $d_P \in C_{p+1}(P; R)$이다. 거꾸로 모든 $P$에서 $c_P \in B_p(P; R)$이면, $c_P \ne 0$인 유한 개의 $P$에서 $c_P = \partial d^P$인 $d^P \in C_{p+1}(P; R)$를 하나씩 고르면 $c = \partial \sum_P d^P$이다.

(ii) $c \in Z_p(P; R)$가 $B_p(X; R)$에 들면 (i)에 의해 $c = c_P \in B_p(P; R)$이다.

(iii) $z \in Z_p(X; R)$이면 $z = \sum_k z_{P_k}$이고 (i)에 의해 각 $z_{P_k}$는 순환이므로 전사이다. $z_k \in Z_p(P_k; R)$의 합 $z$가 $B_p(X; R)$에 들면 $z_{P_k} = z_k$이므로 (i)에 의해 $z_k \in B_p(P_k; R)$이다. 그러므로 단사이다.
:::

## 예시와 반례

:::example[유리수의 공간]
$\mathbb{R}$의 부분공간 $\mathbb{Q}$의 경로 성분은 한 점씩입니다(경로 성분의 (11)의 (ii)). (1)에 의해 $H_0(\mathbb{Q}; R) \cong R^{(\mathbb{Q})}$이고, $p \ge 1$이면 (4)의 (i)과 한 점의 호몰로지에 의해 $H_p(\mathbb{Q}; R)$는 영가군입니다. $\mathbb{Q}$에 이산위상을 준 공간도 경로 성분이 한 점씩이므로 같은 호몰로지를 갖습니다. 두 공간은 위상동형이 아니지만 특이 호몰로지로는 구별되지 않습니다.
:::

:::counterexample[연결이지만 경로연결이 아닌 공간]
[[topologists-sine-curve|위상수학자의 사인곡선]]은 연결이지만 [[sine-curve-is-not-path-connected|경로연결이 아닙니다]]. (3)에 의해 그 $\tilde{H}_0$은 영가군이 아닙니다. 특이 호몰로지가 세는 것은 연결 성분이 아니라 경로 성분입니다. 단체 복합체의 실현에서는 두 가지가 같아서 이 차이가 보이지 않았습니다.
:::

## 확인 질문

:::check[구간에서 한 점을 뺀 공간]
$X = [0, 1] - \{\tfrac{1}{2}\}$이면 $H_0(X; \mathbb{Z})$와 $\tilde{H}_0(X; \mathbb{Z})$는 무엇입니까?

---

경로 성분은 $\tfrac{1}{2}$보다 작은 부분과 큰 부분 둘입니다. $H_0(X; \mathbb{Z}) \cong \mathbb{Z}^2$이고 $\tilde{H}_0(X; \mathbb{Z})$는 $[1] - [0]$의 정수배 전체로 $\mathbb{Z}$와 동형입니다. 여기서 $0$과 $1$은 $X$의 점입니다.
:::

:::check[경로 성분이 무한히 많을 때의 높은 차수]
경로 성분이 무한히 많은 공간의 순환 하나는 몇 개의 성분에 걸쳐 있을 수 있습니까?

---

유한 개입니다. 사슬은 단체 유한 개의 일차결합이고 단체 하나는 성분 하나에 들기 때문입니다. 그래서 무한히 많은 성분에 순환을 하나씩 두고 모두 더한 것은 사슬이 아닙니다.
:::
