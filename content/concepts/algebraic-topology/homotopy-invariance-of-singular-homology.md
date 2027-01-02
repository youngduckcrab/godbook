---
title: 특이 호몰로지의 호모토피 불변성
title_en: Homotopy Invariance of Singular Homology
aliases: [특이 호몰로지의 호모토피 불변성, 각기둥 작용소, prism operator, homotopy invariance of singular homology]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10", "55P10"]
level: grad
summary: 단체와 구간의 곱인 각기둥을 아핀 단체로 나누어, 아랫면과 윗면의 포함함수 사이의 사슬 호모토피를 식으로 만든다. 따라서 호모토픽한 연속함수는 모든 공간의 특이 호몰로지에 같은 준동형을 유도하고, 호모토피 동치인 공간의 특이 호몰로지는 동형이다.
requires: [module, singular-simplex-and-chain-complex, singular-homology, homotopy-of-maps, homotopy-equivalence, contractible-space, deformation-retraction, retraction, chain-homotopy, internal-direct-sum-of-submodules, maps-into-a-product]
sources:
  - ref: chen-napkin
    loc: "Singular homology 장, Geometry of chain complexes 소절, tex/homology/singular.tex:563–730; The homology functor and chain complexes 절, Theorem [Homology is a functor hTop → Ab], tex/homology/singular.tex:436; The singular homology groups 절, Example [Contractible spaces], tex/homology/singular.tex:376–392; Excision and relative homology 장, Example [Examples of deformation retracts], tex/homology/excision.tex:259–274"
    checked: original
    note: "출처는 각기둥 작용소를 같은 식으로 정의하고 경계의 식을 주장으로 적은 뒤 낮은 차원의 그림으로 설명한다. (1)의 증명은 항을 짝지어 여기에 적었다. 예시 '네모를 나눈 두 삼각형'은 출처 648–660 행의 설명과 같은 두 삼각형이다. 예시 '평면에서 한 점을 뺀 공간'의 변형 수축은 excision.tex:271–272 의 예에서 2차원인 경우이다."
  - ref: miller-devalapurkar-algebraic-topology
    loc: "5 Homotopy, star-shaped regions, Theorem 5.2–Proposition 5.12, pp. 14–15; 6 Homotopy invariance of homology, Theorem 6.1, pp. 17–18"
    checked: original
    note: "출처는 단체의 곱을 귀납으로 만들고 그것으로 사슬 호모토피를 얻는다. 이 항목은 각기둥을 나누는 식을 바로 쓴다. 14–15쪽은 구면이 원점을 뺀 유클리드 공간의 변형 수축이라는 예를 든다. 예시 '평면에서 한 점을 뺀 공간'은 그 2차원의 경우이다."
  - ref: isabelle-hol-homology
    loc: "Simplices.thy:2795 (homotopic_imp_homologous_rel_chain_maps); Homology_Groups.thy:1045 (homology_homotopy_axiom), 1791–1843 (호모토피 동치), 1923–1983 (단면사상과 수축사상), 2023 (group_isomorphisms_homology_group_prod_retract)"
    checked: original
    note: "2795 행은 상대 순환에 대한 진술이고, 증명 안에서 각기둥을 같은 꼴의 아핀 단체로 나눈다. 1923 행과 2023 행이 수축사상에 관한 (4)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$는 정수이며 $X$, $Y$는 위상공간이다. 표준 단체와 그 꼭짓점 $v_i$, 아핀 단체, 특이 사슬, $f_\sharp$은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이고, $H_p(X; R)$, $\tilde{H}_p(X; R)$, $f_*$는 [[singular-homology|특이 호몰로지]]의 것이다. 호모토피는 [[homotopy-of-maps|연속사상의 호모토피]]의 것, 호모토피 동치사상은 [[homotopy-equivalence|호모토피 동치]]의 것, 축약가능한 공간은 [[contractible-space|축약가능한 공간]]의 것, 변형 수축은 [[deformation-retraction|변형 수축]]의 것, 수축사상은 [[retraction|수축]]의 것이다. 사슬 호모토피는 [[chain-homotopy|사슬 호모토피]]의 것이다.

$r \in [0, 1]$에 대하여 $j_r(x) = (x, r)$인 연속함수를 $j_r : X \to X \times [0, 1]$로 쓴다.

**각기둥 작용소.** $p \ge 0$일 때 $\Delta^p \times [0, 1]$의 점 $a_i = (v_i, 0)$과 $b_i = (v_i, 1)$을 두고
$$
\begin{aligned}
&P(\iota_p) \\
&= \sum_{i=0}^{p} (-1)^i [a_0, \dots, a_i, b_i, \dots, b_p] \\
&\in C_{p+1}(\Delta^p \times [0, 1]; R)
\end{aligned}
$$
라 한다. $\sigma \in \operatorname{Sing}_p(X)$에 대하여 $P(\sigma) = (\sigma \times i_{[0,1]})_\sharp P(\iota_p)$로 정한 $R$-준동형을 $P : C_p(X; R) \to C_{p+1}(X \times [0, 1]; R)$로 쓰고 **각기둥 작용소**(prism operator)라 한다. $(\sigma \times i_{[0,1]})(s, r) = (\sigma(s), r)$이다. $p < 0$이면 $P$는 영 준동형으로 둔다.

다음이 성립한다.

1. (각기둥의 경계) 모든 $c \in C_p(X; R)$에서
   $$
   \begin{aligned}
   &\partial P(c) + P(\partial c) \\
   &= (j_1)_\sharp(c) - (j_0)_\sharp(c)
   \end{aligned}
   $$
   이다. $f : X \to Y$가 연속이면 $(f \times i_{[0,1]})_\sharp \circ P = P \circ f_\sharp$이다. $A \subseteq X$이면 $P(C_p(A; R)) \subseteq C_{p+1}(A \times [0, 1]; R)$이다.
2. (호모토피 불변성) $f, g : X \to Y$가 연속이고 $F : X \times [0, 1] \to Y$가 $f$에서 $g$로의 호모토피이면 $F_\sharp \circ P$는 $f_\sharp$에서 $g_\sharp$로의 사슬 호모토피이다. 따라서 모든 $p$에서 $f_* = g_* : H_p(X; R) \to H_p(Y; R)$이고, $X \ne \emptyset$이면 축약 호몰로지에서도 그렇다.
3. (호모토피 동치) $f : X \to Y$가 호모토피 동치사상이면 $f_*$는 모든 $H_p$에서 동형사상이고, $X \ne \emptyset$이면 모든 $\tilde{H}_p$에서도 그렇다. 특히 다음이 성립한다.
   - (i) $X$가 축약가능하면 모든 $\tilde{H}_p(X; R)$는 영가군이다.
   - (ii) $X$가 부분공간 $A$로 변형 수축되면 포함함수 $i : A \to X$는 모든 $p$에서 동형사상 $i_* : H_p(A; R) \to H_p(X; R)$를 유도한다.
4. (수축사상) $A \subseteq X$이고 $r : X \to A$가 수축사상이며 $i : A \to X$가 포함함수이면 $i_*$는 단사이고, $H_p(X; R)$는 $i_*(H_p(A; R))$와 $\operatorname{Ker} r_*$의 [[internal-direct-sum-of-submodules|내부 직합]]이다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$ an integer and $X$, $Y$ topological spaces. For $r \in [0, 1]$ write $j_r : X \to X \times [0, 1]$ for the continuous map $j_r(x) = (x, r)$.

**The prism operator.** For $p \ge 0$ let $a_i = (v_i, 0)$ and $b_i = (v_i, 1)$ in $\Delta^p \times [0, 1]$, and put $P(\iota_p) = \sum_{i=0}^{p} (-1)^i [a_0, \dots, a_i, b_i, \dots, b_p] \in C_{p+1}(\Delta^p \times [0, 1]; R)$. The $R$-homomorphism $P : C_p(X; R) \to C_{p+1}(X \times [0, 1]; R)$ with $P(\sigma) = (\sigma \times i_{[0,1]})_\sharp P(\iota_p)$ for $\sigma \in \operatorname{Sing}_p(X)$ is the **prism operator**, where $(\sigma \times i_{[0,1]})(s, r) = (\sigma(s), r)$. For $p < 0$ let $P$ be zero.

The following hold.

1. (Boundary of the prism) $\partial P(c) + P(\partial c) = (j_1)_\sharp(c) - (j_0)_\sharp(c)$ for all $c \in C_p(X; R)$. If $f : X \to Y$ is continuous, then $(f \times i_{[0,1]})_\sharp \circ P = P \circ f_\sharp$. If $A \subseteq X$, then $P(C_p(A; R)) \subseteq C_{p+1}(A \times [0, 1]; R)$.
2. (Homotopy invariance) If $f, g : X \to Y$ are continuous and $F : X \times [0, 1] \to Y$ is a homotopy from $f$ to $g$, then $F_\sharp \circ P$ is a chain homotopy from $f_\sharp$ to $g_\sharp$. Hence $f_* = g_* : H_p(X; R) \to H_p(Y; R)$ for all $p$, and likewise on reduced homology if $X \ne \emptyset$.
3. (Homotopy equivalences) If $f : X \to Y$ is a homotopy equivalence, $f_*$ is an isomorphism on every $H_p$, and on every $\tilde{H}_p$ if $X \ne \emptyset$. In particular the following hold.
   - (i) If $X$ is contractible, every $\tilde{H}_p(X; R)$ is zero.
   - (ii) If $X$ deformation retracts onto a subspace $A$, the inclusion $i : A \to X$ induces isomorphisms $i_* : H_p(A; R) \to H_p(X; R)$ for all $p$.
4. (Retractions) If $A \subseteq X$, $r : X \to A$ is a retraction and $i : A \to X$ is the inclusion, then $i_*$ is injective and $H_p(X; R)$ is the internal direct sum of $i_*(H_p(A; R))$ and $\operatorname{Ker} r_*$.
:::

## 직관

호모토피 $F$는 $f$를 $g$로 옮기는 영화입니다. 순환 $z$를 이 영화에 태우면 $f_\sharp(z)$에서 $g_\sharp(z)$까지 쓸고 지나간 자리가 생기고, 그 자리의 겉면이 두 순환의 차이입니다. 쓸고 지나간 자리는 단체와 구간의 곱, 곧 각기둥인데 사슬은 단체로만 되어 있으므로 각기둥을 단체로 나누어야 합니다. 꼭짓점을 아랫면에서 $a_0, \dots, a_i$까지 가다가 윗면의 $b_i$로 올라타 $b_p$까지 가는 방법이 $p + 1$가지이고, 그 하나하나가 단체입니다. $p = 1$이면 네모가 대각선으로 나뉜 두 삼각형입니다.

[[homotopy-invariance-of-homology|단체 호몰로지의 호모토피 불변성]]은 유한 단체 복합체의 실현 사이의 연속함수에 대한 것이었고, 단체 근사를 거쳐 증명했습니다. 여기서는 공간에 아무 조건도 없고 근사도 없습니다. 각기둥을 한 번 나누어 두면 모든 공간에 통합니다.

사슬 호모토피가 [[natural-chain-operators|모형 사슬로 정하는 자연스러운 작용소]]의 (3)으로도 얻어지지만, 식이 짧은 각기둥을 쓰면 어느 사슬이 쓰였는지 눈에 보입니다.

## 증명

:::idea
$P(\iota_p)$의 단체 하나의 면 가운데 가운데의 두 면은 이웃한 단체의 면과 겹쳐 지워지고, 처음과 끝에서 윗면과 아랫면만 남는다. 다른 면은 둘레 위의 각기둥과 지워진다.
:::

:::hint
$[a_0, \dots, a_i, b_i, \dots, b_p]$에서 $a_i$를 뺀 것과 $[a_0, \dots, a_{i-1}, b_{i-1}, \dots, b_p]$에서 $b_{i-1}$을 뺀 것을 견주어 보십시오.
:::

:::proof
**(1).** $(f \times i_{[0,1]}) \circ (\sigma \times i_{[0,1]}) = (f \circ \sigma) \times i_{[0,1]}$이므로 둘째 말이 성립한다. 곱으로 가는 함수의 연속은 [[maps-into-a-product|곱으로 가는 함수]]의 (2)이다. $\sigma(\Delta^p) \subseteq A$이면 $\sigma \times i_{[0,1]}$의 상은 $A \times [0, 1]$에 들므로 셋째 말이 성립한다.

$p < 0$이면 첫째 말의 두 쪽이 모두 $0$이다. $p \ge 0$이라 하자. 모든 항이 $X$에 대하여 자연스러우므로 $c = \iota_p$에서 보이면, $(\sigma \times i_{[0,1]})_\sharp$을 써서 $c = \sigma$에서의 등식을 얻는다. $w_0, \dots, w_q$가 $v_0, \dots, v_p$의 일부를 차례로 적은 열이면 $[w_0, \dots, w_q] \times i_{[0,1]}$은 $(v_i, 0)$, $(v_i, 1)$ 꼴의 점을 꼭짓점으로 하는 아핀 단체를 그런 아핀 단체로 보낸다. 그래서 $P([w_0, \dots, w_q])$는 $P(\iota_q)$의 식에서 $a_i$, $b_i$를 $(w_i, 0)$, $(w_i, 1)$로 바꾼 것이다.

$0 \le i \le p$에서 $Q_i = [a_0, \dots, a_i, b_i, \dots, b_p]$라 하자. 특이 단체와 특이 사슬 복합체의 (4)에 의해
$$
\begin{aligned}
&\partial Q_i = \sum_{k=0}^{i} (-1)^k Q_i^{a_k} \\
&\qquad + \sum_{k=i}^{p} (-1)^{k+1} Q_i^{b_k}
\end{aligned}
$$
이다. $Q_i^{a_k}$와 $Q_i^{b_k}$는 $Q_i$의 꼭짓점의 열에서 $a_k$와 $b_k$를 뺀 아핀 단체이다. $0 \le i \le p + 1$에서 $D_i = [a_0, \dots, a_{i-1}, b_i, \dots, b_p]$로 두면 $Q_i^{a_i} = D_i$, $Q_i^{b_i} = D_{i+1}$이다. 그러므로 $\partial P(\iota_p) = \sum_i (-1)^i \partial Q_i$에서 $k = i$인 항들의 합은
$$
\begin{aligned}
&\sum_{i=0}^{p} (D_i - D_{i+1}) = D_0 - D_{p+1} \\
&= [b_0, \dots, b_p] - [a_0, \dots, a_p] \\
&= (j_1)_\sharp(\iota_p) - (j_0)_\sharp(\iota_p)
\end{aligned}
$$
이다. $k \ne i$인 항들의 합은
$$
\sum_{k < i} (-1)^{i+k} Q_i^{a_k} - \sum_{k > i} (-1)^{i+k} Q_i^{b_k}
$$
이다. $p = 0$이면 이런 항이 없고 $P(\partial\iota_0) = 0$이다. $p \ge 1$이면 $\partial \iota_p = \sum_k (-1)^k [v_0, \dots, \widehat{v_k}, \dots, v_p]$이고, $v_k$를 뺀 열에서 $v_i$의 자리 번호는 $i < k$이면 $i$, $i > k$이면 $i - 1$이므로
$$
\begin{aligned}
&P(\partial \iota_p) = \sum_{i < k} (-1)^{k+i} Q_i^{b_k} \\
&\qquad + \sum_{i > k} (-1)^{k+i-1} Q_i^{a_k}
\end{aligned}
$$
이다. 이것은 앞의 합의 $-1$배이다. 그러므로 (1)의 등식이 성립한다.

**(2).** $F \circ j_0 = f$, $F \circ j_1 = g$이므로 (1)에 $F_\sharp$을 쓰면 $\partial F_\sharp P + F_\sharp P \partial = g_\sharp - f_\sharp$이다. 사슬 호모토피의 (1)의 (i)에 의해 유도 사상은 같다. 축약 호몰로지의 유도 사상은 $H_p$의 것을 제한한 것이므로(특이 호몰로지의 (1), (2)) 역시 같다.

**(3).** $g$가 $f$의 호모토피 역사상이면 (2)와 특이 호몰로지의 (2)에 의해 $g_* \circ f_*$와 $f_* \circ g_*$는 항등함수이다. $X \ne \emptyset$이면 $Y \ne \emptyset$이고, 제한한 것도 그렇다. (i) 축약가능한 공간의 (3)에 의해 $X$는 한 점 공간과 호모토피 동치이고, 한 점 공간의 축약 호몰로지는 모두 영가군이다(특이 호몰로지의 (3)). (ii) 호모토피 동치의 (4)에 의해 $i$는 호모토피 동치사상이다.

**(4).** $r \circ i = i_A$이므로 $r_* \circ i_*$는 항등함수이고 $i_*$는 단사이다. $\xi \in H_p(X; R)$이면 $\xi = i_*r_*\xi + (\xi - i_*r_*\xi)$이고 $r_*(\xi - i_*r_*\xi) = 0$이다. $i_*\alpha \in \operatorname{Ker} r_*$이면 $\alpha = r_*i_*\alpha = 0$이다. 부분가군의 내부 직합의 (3)에 의해 내부 직합이다.
:::

## 예시와 반례

:::example[네모를 나눈 두 삼각형]
$X = [0, 1]$이고 $\sigma = [0, 1]$은 점 $0$, $1$을 꼭짓점으로 하는 아핀 $1$-단체라 합시다. $P(\sigma) = [(0,0), (0,1), (1,1)] - [(0,0), (1,0), (1,1)]$입니다. 두 삼각형의 경계를 더하면 대각선 $[(0,0), (1,1)]$이 지워지고
$$
\begin{aligned}
&\partial P(\sigma) \\
&= [(0,1), (1,1)] - [(0,0), (1,0)] \\
&\quad + [(0,0), (0,1)] - [(1,0), (1,1)]
\end{aligned}
$$
이 남습니다. 윗변에서 아랫변을 뺀 것과, $-P(\partial\sigma)$인 두 옆변입니다.
:::

:::example[평면에서 한 점을 뺀 공간]
$\mathbb{C} - \{0\}$은 원 $\mathbb{T}$로 변형 수축됩니다([[deformation-retraction|변형 수축]]의 (4)의 (iii)). (3)에 의해 포함함수는 $H_p(\mathbb{T}; R)$에서 $H_p(\mathbb{C} - \{0\}; R)$로의 동형사상을 유도합니다. 반면 $\mathbb{C}$는 축약가능하므로 $\tilde{H}_p(\mathbb{C}; R)$는 모두 영가군입니다.
:::

:::counterexample[호몰로지에서는 같지만 사슬에서는 다르다]
$X = \{x\}$가 한 점이고 $Y = [0, 1]$이며 $f(x) = 0$, $g(x) = 1$이면 $f$와 $g$는 호모토픽합니다. 그러나 $f_\sharp(x)$는 점 $0$, $g_\sharp(x)$는 점 $1$로 서로 다른 $0$-사슬입니다. (2)가 말하는 것은 $f_\sharp = g_\sharp$가 아니라 두 사슬의 차이가 경계라는 것입니다.
:::

## 확인 질문

:::check[가운데에서 멈추기]
$F : X \times [0, 1] \to Y$가 호모토피이면 모든 $r \in [0, 1]$에서 $(F \circ j_r)_*$는 같은 준동형입니까?

---

그렇습니다. $r$을 고정하면 $(x, t)$를 $F(x, tr)$로 보내는 함수가 $F \circ j_0$에서 $F \circ j_r$로의 호모토피이므로 (2)에 의해 $(F \circ j_r)_* = (F \circ j_0)_*$입니다.
:::

:::check[수축과 직합]
$H_1(X; \mathbb{Z}) = \{0\}$이고 $H_1(A; \mathbb{Z}) \ne \{0\}$인 부분공간 $A \subseteq X$로 가는 수축사상이 있습니까?

---

없습니다. 있다면 (4)에 의해 $i_* : H_1(A; \mathbb{Z}) \to H_1(X; \mathbb{Z})$가 단사여야 하는데 도착하는 쪽이 영가군입니다.
:::
