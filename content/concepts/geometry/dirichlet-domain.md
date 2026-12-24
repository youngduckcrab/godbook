---
title: 디리클레 영역
title_en: Dirichlet Domains
aliases: [디리클레 다각형, 보로노이 조각, Dirichlet domain, Dirichlet region, Voronoi cell of an orbit, Voronoi domain]
kind: theorem
field: geometry
msc: ["20H10", "51M20", "52C20"]
level: undergrad
summary: "이산적으로 작용하는 군과 안정자가 자명한 점 p 에 대하여, 궤도의 점 가운데 p 가 가장 가까운 점 전체를 디리클레 영역으로 정의한다. 이것이 닫힌 쌍곡 볼록집합이고 원판 안에서는 반평면 유한 개의 교집합과 같음을 보인다. 군의 원소로 옮긴 것들이 상반평면을 덮고 내부끼리 만나지 않으며 원판마다 유한 개만 만난다는 것도 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, finite-set, subset-of-finite-set, family-of-sets, metric-space, open-ball, closed-set, interior-and-closure, compact-space, connected-space, group, subgroup, group-action, orbit-of-an-action, stabilizer-and-fixed-points, hyperbolic-distance, hyperbolic-isometry, hyperbolic-circles-and-topology, hyperbolic-line, hyperbolic-segments-and-rays, isometries-of-the-half-plane, hyperbolic-reflection, sides-of-a-hyperbolic-line, hyperbolically-convex-set, hyperbolic-area, invariance-of-hyperbolic-area, discrete-group-of-hyperbolic-isometries]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.3.4 Voronoi tessellations, Proposition 3.3.4, p.88–89; 3.4.1 Fundamental and Dirichlet domains, Definition 3.4.1, Proposition 3.4.2, p.89–90; 3.4.8 Flat tori, Exercise 3.4.10, p.95; 3.4.9 Real projective spaces, Exercise 3.4.14, p.96"
    checked: original
    note: "출처는 이산인 점의 집합 S 의 점 p 마다 S 의 점 가운데 p 가 가장 가까운 점의 집합 D(p) 를 정하고, 이것이 다면체이며 n차원 쌍곡공간의 tessellation 을 이룬다는 것을 증명한다. 그리고 안정자가 자명한 점 p 의 궤도에 이것을 써서 D(p) 를 'the Dirichlet domain' 이라 부른다. 이 항목의 정의가 이것이고, 증명의 뼈대(두 점에서 같은 거리에 있는 점의 집합이 직선이라는 것, 궤도의 점이 원판마다 유한 개라는 것, 가장 가까운 점의 존재)도 같다. 출처는 D(gp) = g(D(p)) 를 구성에서 바로 나오는 것으로 적고, (4)가 그것이다. 이 항목은 다면체와 tessellation 이라는 말을 쓰지 않고, 원판 안에서 유한 개의 닫힌 쌍곡 반평면의 교집합과 같다는 것, 내부의 특징을 번호로 적는다. (6)의 첫 등식은 출처의 증명에 D(p) ∩ D(p′) = D(p) ∩ ∂H_{p′} 꼴로 나온다. Exercise 3.4.10 은 정수 벡터만큼 미는 군의 디리클레 영역이 단위 정육면체라는 것, Exercise 3.4.14 는 구면에서 원소가 둘인 군의 디리클레 영역이 반구라는 것이다. 앞의 것은 예시 '가로로 미는 군에서 계산하기'와, 뒤의 것은 예시 '쌍곡 반사 하나가 만드는 군'과 같은 발상이다. 출처의 'fundamental domain' 에 해당하는 이름은 두지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
"이산적으로 작용한다", 항등함수를 $1$로 쓰는 약속, $\gamma\gamma'$과 $\gamma S$, 안정자 $\Gamma_p$는 [[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]]의 것이다. 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 닫힌 쌍곡 원판은 [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]], 쌍곡 수직이등분선은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]], 닫힌 쌍곡 반평면과 그 경계 직선은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], 쌍곡 볼록은 [[hyperbolically-convex-set|쌍곡 볼록집합]], 쌍곡 넓이와 $\operatorname{Box}_n$은 [[hyperbolic-area|쌍곡 넓이]]의 것이다. 내부와 폐포는 [[interior-and-closure]]의 것이고 $\mathfrak{H}$에서 말한다.

**디리클레 영역.** $\Gamma$가 $\mathfrak{H}$에 이산적으로 작용하는 $\operatorname{Isom}(\mathfrak{H})$의 부분군이고 $p$가 $\Gamma_p = \{1\}$인 $\mathfrak{H}$의 점이라 하자.
$$
\begin{aligned}
\operatorname{Vor}_\Gamma(p) = \{&z \in \mathfrak{H} : \text{모든 } \gamma \in \Gamma \text{에서} \\
&d_{\mathfrak{H}}(z, p) \le d_{\mathfrak{H}}(z, \gamma(p))\}
\end{aligned}
$$
를 $\Gamma$의 $p$에서의 **디리클레 영역**(Dirichlet domain)이라 한다. "디리클레 영역"은 한 덩어리의 이름이고, 이 집합은 열린집합이 아닐 수 있다. 이런 $p$는 언제나 있다(이산적으로 작용하는 등거리사상의 군의 (7)). $\Gamma = \{1\}$이면 $\operatorname{Vor}_\Gamma(p) = \mathfrak{H}$이다.

$\gamma \in \Gamma$, $\gamma \ne 1$이면 $\gamma(p) \ne p$이다. $p$와 $\gamma(p)$의 쌍곡 수직이등분선을 $L_\gamma$로 쓰고
$$
\begin{aligned}
H_\gamma = \{&z \in \mathfrak{H} : \\
&d_{\mathfrak{H}}(z, p) \le d_{\mathfrak{H}}(z, \gamma(p))\}
\end{aligned}
$$
로 둔다. $H_\gamma$는 경계 직선이 $L_\gamma$인 닫힌 쌍곡 반평면이다(아래 증명). $D = \operatorname{Vor}_\Gamma(p)$라 하면 다음이 성립한다.

1. (**닫힌 쌍곡 볼록집합**) $D$는 $1$이 아닌 $\gamma \in \Gamma$마다 둔 $H_\gamma$의 교집합이다($\Gamma = \{1\}$이면 $\mathfrak{H}$로 읽는다). $D$는 $\mathfrak{H}$에서 닫힌집합이고 쌍곡 볼록이다.
2. (**원판 안에서는 유한 개**) $r$이 양의 실수이고 $K$가 중심이 $p$이고 반지름이 $r$인 닫힌 쌍곡 원판이며
   $$
   \begin{aligned}
   \Phi = \{&\gamma \in \Gamma : \\
   &0 < d_{\mathfrak{H}}(p, \gamma(p)) \le 2r\}
   \end{aligned}
   $$
   이라 하자.
   - (i) $\Phi$는 유한집합이고, $K$의 점 $z$에 대하여 $z \in D$인 것은 정확히 모든 $\gamma \in \Phi$에서 $z \in H_\gamma$일 때이다.
   - (ii) $D$의 모든 점 $z$에서 $d_{\mathfrak{H}}(p, z) < r$이면, $D$는 $\gamma \in \Phi$마다 둔 유한 개의 닫힌 쌍곡 반평면 $H_\gamma$의 교집합이다. 따라서 $D$가 콤팩트이면 $D$는 유한 개의 닫힌 쌍곡 반평면의 교집합이다.
3. (**내부**) $D$의 내부는
   $$
   \begin{aligned}
   &\{z \in \mathfrak{H} : \\
   &\ 1\text{이 아닌 모든 } \gamma \in \Gamma \text{에서} \\
   &\ d_{\mathfrak{H}}(z, p) < d_{\mathfrak{H}}(z, \gamma(p))\}
   \end{aligned}
   $$
   이고 $p$를 원소로 갖는다. $D$는 그 내부의 폐포이고, 내부에 들지 않는 $D$의 점은 어떤 $L_\gamma$($\gamma \ne 1$)에 든다.
4. (**옮기기**) $\gamma \in \Gamma$이면 $\gamma D = \operatorname{Vor}_\Gamma(\gamma(p))$이다. 더 일반으로 $f \in \operatorname{Isom}(\mathfrak{H})$이면 $f(D) = \operatorname{Vor}_{f\Gamma f^{-1}}(f(p))$이다.
5. (**덮는다**) $\mathfrak{H}$의 모든 점 $z$에 대하여 $z \in \gamma D$인 $\gamma \in \Gamma$가 있다.
6. (**내부는 겹치지 않는다**) $\gamma \in \Gamma$, $\gamma \ne 1$이면 $D \cap \gamma D = D \cap L_\gamma$이다. $\gamma$, $\gamma'$이 $\Gamma$의 서로 다른 원소이면 $\gamma D$의 내부는 $\gamma' D$와 만나지 않고, $\gamma D \cap \gamma' D$의 쌍곡 넓이는 $0$이다.
7. (**국소적으로 유한하다**) $r > 0$이고 $K$가 (2)의 원판이면, $\gamma D \cap K \ne \emptyset$인 $\gamma \in \Gamma$에서 $d_{\mathfrak{H}}(p, \gamma(p)) \le 2r$이다. 따라서 $\mathfrak{H}$의 콤팩트 부분집합마다 그것과 만나는 $\gamma D$는 유한 개의 $\gamma$에서만 나온다. $\Gamma' \subseteq \Gamma$이면 $\gamma \in \Gamma'$마다 둔 $\gamma D$의 합집합은 $\mathfrak{H}$에서 닫힌집합이다.
8. (넓이를 잴 수 있다) 모든 자연수 $n$에서 $D \cap \operatorname{Box}_n$의 유클리드 넓이가 있다. 따라서 $D$가 콤팩트이면 $D$는 쌍곡 넓이를 갖는다.
:::

:::english
The phrase "acts discretely", the convention of writing $1$ for the identity map, the notations $\gamma\gamma'$ and $\gamma S$, and the stabilizer $\Gamma_p$ are as in the entry on groups of isometries acting discretely. The hyperbolic distance $d_{\mathfrak{H}}$, closed hyperbolic discs, hyperbolic perpendicular bisectors, closed hyperbolic half-planes and their boundary lines, hyperbolic convexity, hyperbolic area and $\operatorname{Box}_n$ are as in the cited entries. Interior and closure are taken in $\mathfrak{H}$.

**Dirichlet domains.** Let $\Gamma$ be a subgroup of $\operatorname{Isom}(\mathfrak{H})$ acting discretely on $\mathfrak{H}$, and let $p$ be a point of $\mathfrak{H}$ with $\Gamma_p = \{1\}$. The set
$$
\begin{aligned}
\operatorname{Vor}_\Gamma(p) = \{&z \in \mathfrak{H} : \text{for all } \gamma \in \Gamma, \\
&d_{\mathfrak{H}}(z, p) \le d_{\mathfrak{H}}(z, \gamma(p))\}
\end{aligned}
$$
is called the **Dirichlet domain** of $\Gamma$ at $p$. The name is a single unit, and the set need not be open. Such a point $p$ always exists. If $\Gamma = \{1\}$, then $\operatorname{Vor}_\Gamma(p) = \mathfrak{H}$.

If $\gamma \in \Gamma$ and $\gamma \ne 1$, then $\gamma(p) \ne p$. We write $L_\gamma$ for the hyperbolic perpendicular bisector of $p$ and $\gamma(p)$, and put
$$
\begin{aligned}
H_\gamma = \{&z \in \mathfrak{H} : \\
&d_{\mathfrak{H}}(z, p) \le d_{\mathfrak{H}}(z, \gamma(p))\}.
\end{aligned}
$$
This is a closed hyperbolic half-plane with boundary line $L_\gamma$. With $D = \operatorname{Vor}_\Gamma(p)$ the following hold.

1. (**A closed hyperbolically convex set**) $D$ is the intersection of the $H_\gamma$ over all $\gamma \in \Gamma$ with $\gamma \ne 1$ (read as $\mathfrak{H}$ if $\Gamma = \{1\}$). It is closed in $\mathfrak{H}$ and hyperbolically convex.
2. (**Finitely many inside a disc**) Let $r$ be a positive real, let $K$ be the closed hyperbolic disc with centre $p$ and radius $r$, and let
   $$
   \begin{aligned}
   \Phi = \{&\gamma \in \Gamma : \\
   &0 < d_{\mathfrak{H}}(p, \gamma(p)) \le 2r\}
   \end{aligned}.
   $$
   - (i) $\Phi$ is finite, and a point $z$ of $K$ lies in $D$ if and only if $z \in H_\gamma$ for all $\gamma \in \Phi$.
   - (ii) If $d_{\mathfrak{H}}(p, z) < r$ for every point $z$ of $D$, then $D$ is the intersection of the finitely many closed hyperbolic half-planes $H_\gamma$ with $\gamma \in \Phi$. Hence a compact $D$ is an intersection of finitely many closed hyperbolic half-planes.
3. (**The interior**) The interior of $D$ is
   $$
   \begin{aligned}
   &\{z \in \mathfrak{H} : d_{\mathfrak{H}}(z, p) < d_{\mathfrak{H}}(z, \gamma(p)) \\
   &\qquad \text{for all } \gamma \in \Gamma \text{ with } \gamma \ne 1\}
   \end{aligned}
   $$
   and contains $p$. The set $D$ is the closure of its interior, and every point of $D$ outside the interior lies on some $L_\gamma$ with $\gamma \ne 1$.
4. (**Moving it**) If $\gamma \in \Gamma$, then $\gamma D = \operatorname{Vor}_\Gamma(\gamma(p))$. More generally, if $f \in \operatorname{Isom}(\mathfrak{H})$, then $f(D) = \operatorname{Vor}_{f\Gamma f^{-1}}(f(p))$.
5. (**Covering**) For every point $z$ of $\mathfrak{H}$ there is $\gamma \in \Gamma$ with $z \in \gamma D$.
6. (**Interiors do not overlap**) If $\gamma \in \Gamma$ and $\gamma \ne 1$, then $D \cap \gamma D = D \cap L_\gamma$. If $\gamma$, $\gamma'$ are distinct elements of $\Gamma$, then the interior of $\gamma D$ does not meet $\gamma' D$, and $\gamma D \cap \gamma' D$ has hyperbolic area $0$.
7. (**Local finiteness**) If $r > 0$ and $K$ is the disc in (2), then $d_{\mathfrak{H}}(p, \gamma(p)) \le 2r$ for every $\gamma \in \Gamma$ with $\gamma D \cap K \ne \emptyset$. Hence every compact subset of $\mathfrak{H}$ meets $\gamma D$ for only finitely many $\gamma$. If $\Gamma' \subseteq \Gamma$, then the union of the $\gamma D$ over $\gamma \in \Gamma'$ is closed in $\mathfrak{H}$.
8. (Its area can be measured) For every natural number $n$ the set $D \cap \operatorname{Box}_n$ has Euclidean area. Hence a compact $D$ has hyperbolic area.
:::

## 직관

궤도의 점마다 우체국이 하나씩 있다고 합시다. 어느 점에 있든 가장 가까운 우체국으로 간다면, 우체국마다 맡는 구역이 생깁니다. $p$에 있는 우체국의 구역이 디리클레 영역입니다. 두 우체국까지의 거리가 같은 곳에서는 구역이 겹치지만, 그런 곳은 쌍곡 수직이등분선 위뿐입니다.

군은 우체국들을 서로 옮기므로 구역도 서로 옮깁니다. 구역은 모두 같은 모양이고, 합치면 상반평면 전체입니다.

구역의 경계를 정하는 데는 멀리 있는 우체국이 끼어들지 않습니다. $p$에서 $r$ 안에 있는 점에게 $p$보다 가까운 우체국은 $p$에서 $2r$ 안에 있어야 합니다. 이산적으로 작용한다는 가정이 그런 우체국을 유한 개로 묶습니다. 그래서 원판 하나 안에서는 유한 개의 직선만 살피면 됩니다. (3)의 내부의 특징과 (7), (8)이 모두 여기에서 나옵니다.

$p$의 안정자가 자명하다는 가정은 (6)에 쓰입니다. $1$이 아닌 원소가 $p$를 고정하면 우체국 하나에 원소가 둘 이상 붙어, 서로 다른 원소로 옮긴 구역이 똑같아집니다.

## 증명

:::idea
$d_{\mathfrak{H}}(z, \gamma(p)) < d_{\mathfrak{H}}(z, p)$이면 $d_{\mathfrak{H}}(p, \gamma(p)) < 2d_{\mathfrak{H}}(z, p)$이다. 이 부등식으로 원판 안의 일을 유한 개의 $\gamma$의 일로 바꾼다. 덮는다는 것은 유한집합의 최솟값이 있다는 것이다.
:::

:::hint
$z$를 고정하고 $d_{\mathfrak{H}}(z, \gamma(p))$가 가장 작은 $\gamma$가 있다면, $z$는 어느 $\gamma D$에 드는가? $d_{\mathfrak{H}}(z, \gamma(p)) \le d_{\mathfrak{H}}(z, p)$인 $\gamma$는 몇 개인가?
:::

:::proof
$d_{\mathfrak{H}}$를 $d$로 줄여 쓴다. "반사 (5)", "반사 (6)"은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]], "볼록 (5)"는 [[hyperbolically-convex-set|쌍곡 볼록집합]]의 번호이다. 반사 (5)와 (6)에 의해, 실수 $a$, $b$, $c$가 있어 $d(z, p) \le d(z, \gamma(p))$인 것은 $a|z|^2 + b\operatorname{Re} z + c \le 0$인 것과 같고 $L_\gamma$는 계수가 $(a, b, c)$인 쌍곡 직선이다. 계수를 $\sqrt{b^2 - 4ac}$로 나누면 $H_\gamma$는 경계 직선이 $L_\gamma$인 닫힌 쌍곡 반평면이고, $d(z, p) < d(z, \gamma(p))$인 점의 집합은 $H_\gamma - L_\gamma$이다. [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 (2)에 의해 $H_\gamma - L_\gamma$는 열린집합이고 $H_\gamma$의 내부이다.

**1의 증명.** $\gamma = 1$인 조건은 언제나 성립하므로 첫 문장은 정의이다. 닫힌 쌍곡 반평면은 닫힌집합이고 쌍곡 볼록이다. 닫힌집합의 교집합은 닫힌집합이고([[closed-set]]의 (2)), 쌍곡 볼록집합의 교집합은 쌍곡 볼록이다(쌍곡 볼록집합의 (3)의 (i)).

**2의 증명.** (i) $\Gamma$가 이산적으로 작용하므로 $\Phi$는 유한집합이다. $z \in K$이고 $\gamma \ne 1$이 $\Phi$에 들지 않으면 $d(p, \gamma(p)) > 2r$이므로
$$
\begin{aligned}
d(z, \gamma(p)) &\ge d(p, \gamma(p)) - d(z, p) \\
&> 2r - r \ge d(z, p)
\end{aligned}
$$
이다. 곧 $z \in H_\gamma - L_\gamma$이다. 따라서 $K$의 점에서는 $\Phi$의 원소에 대한 조건만 남는다.

(ii) $P$를 $\gamma \in \Phi$마다 둔 $H_\gamma$의 교집합($\Phi = \emptyset$이면 $\mathfrak{H}$)이라 하자. $D \subseteq P$이고 $P \cap K = D \cap K$이다. $z \in P$이고 $d(p, z) \ge r$이라 가정하자. $P$는 쌍곡 볼록이고 $p \in P$이므로 $[p, z]_{\mathfrak{H}} \subseteq P$이다. [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (3)에 의해 $d(p, u) = r$인 $u \in [p, z]_{\mathfrak{H}}$가 있고, $u \in P \cap K \subseteq D$이다. 이것은 $D$의 점이 모두 $p$에서 $r$보다 가깝다는 것에 어긋난다. 따라서 $P \subseteq K$이고 $P = D$이다. $D$가 콤팩트이면 유계이므로([[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (4)) 이런 $r$이 있다.

**3의 증명.** 진술의 집합을 $U$라 하자. $z \in U$이고 $r = d(z, p) + 1$로 (2)의 $K$와 $\Phi$를 잡는다. 중심이 $p$이고 반지름이 $r$인 열린 쌍곡 원판과, $\gamma \in \Phi$마다 둔 $H_\gamma - L_\gamma$의 교집합을 $W$라 하자. $W$는 유한 개의 열린집합의 교집합이므로 열린집합이고 $z \in W$이다. $W$의 점은 $K$에 들므로 (2)의 증명에 의해 $\Phi$에 들지 않는 $\gamma \ne 1$에서도 $H_\gamma - L_\gamma$에 든다. 따라서 $W \subseteq U$이고, $U$는 $D$에 포함되는 열린집합이다. 곧 $U \subseteq \operatorname{Int} D$이다. 거꾸로 $\gamma \ne 1$이면 $D \subseteq H_\gamma$이므로 $\operatorname{Int} D \subseteq \operatorname{Int} H_\gamma = H_\gamma - L_\gamma$이다. 따라서 $\operatorname{Int} D = U$이다.

$\gamma \ne 1$이면 $d(p, p) = 0 < d(p, \gamma(p))$이므로 $p \in U$이다. 볼록 (5)의 (iii)에 의해 $D$는 $U$의 폐포이다. $z \in D$이고 $z \notin U$이면 $d(z, p) = d(z, \gamma(p))$인 $\gamma \ne 1$이 있고, $z \in L_\gamma$이다.

**4의 증명.** $f \in \operatorname{Isom}(\mathfrak{H})$라 하자. $f\Gamma f^{-1}$은 이산적으로 작용하고([[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]]의 (5)), $f\gamma f^{-1}$이 $f(p)$를 고정하면 $\gamma$가 $p$를 고정하므로 $f(p)$의 안정자는 $\{1\}$이다. $z \in \mathfrak{H}$에 대하여 $d(f(z), f(p)) = d(z, p)$이고 $d(f(z), f\gamma f^{-1}(f(p))) = d(z, \gamma(p))$이므로, $f(z) \in \operatorname{Vor}_{f\Gamma f^{-1}}(f(p))$인 것은 $z \in D$인 것과 같다. $f$는 전단사이므로 둘째 문장이 나온다. $f = \gamma \in \Gamma$이면 $f\Gamma f^{-1} = \Gamma$이다.

**5의 증명.** $z \in \mathfrak{H}$라 하고 $E = \{\gamma \in \Gamma : d(z, \gamma(p)) \le d(z, p)\}$로 두자. $\gamma \in E$이면 $d(p, \gamma(p)) \le 2d(z, p)$이므로 $E$는 유한집합이고, $1 \in E$이다. 유한집합 $\{d(z, \gamma(p)) : \gamma \in E\}$의 최솟값을 $m$이라 하고 $d(z, \gamma_0(p)) = m$인 $\gamma_0 \in E$를 잡는다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)). $\gamma \in \Gamma$가 $E$에 들지 않으면 $d(z, \gamma(p)) > d(z, p) \ge m$이다. 따라서 모든 $\gamma \in \Gamma$에서 $d(z, \gamma_0(p)) \le d(z, \gamma(p))$이다. $\gamma = \gamma'\gamma_0$으로 쓰면 $\gamma'$은 $\Gamma$의 모든 원소가 되므로 $z \in \operatorname{Vor}_\Gamma(\gamma_0(p))$이고, (4)에 의해 이것은 $\gamma_0 D$이다.

**6의 증명.** $\gamma \ne 1$이라 하자. (4)에 의해 $z \in \gamma D$인 것은 모든 $\gamma' \in \Gamma$에서 $d(z, \gamma(p)) \le d(z, \gamma'(p))$인 것이다. $z \in D \cap \gamma D$이면 $d(z, p) \le d(z, \gamma(p)) \le d(z, p)$이므로 $z \in L_\gamma$이다. $z \in D \cap L_\gamma$이면 모든 $\gamma'$에서 $d(z, \gamma(p)) = d(z, p) \le d(z, \gamma'(p))$이므로 $z \in \gamma D$이다.

$\gamma \ne \gamma'$이라 하자. $\gamma^{-1}\gamma' \ne 1$이므로 (3)에 의해 $D$의 내부는 $D \cap \gamma^{-1}\gamma' D \subseteq L_{\gamma^{-1}\gamma'}$과 만나지 않는다. $\gamma$는 위상동형사상이므로([[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (6)) $\gamma D$의 내부는 $\gamma' D$와 만나지 않는다. $\gamma D \cap \gamma' D$는 쌍곡 직선 $\gamma(L_{\gamma^{-1}\gamma'})$에 포함되는 닫힌집합이므로 쌍곡 넓이가 $0$이다([[hyperbolic-area|쌍곡 넓이]]의 (4)).

**7의 증명.** $z \in \gamma D \cap K$이면 (4)에 의해 $d(z, \gamma(p)) \le d(z, p) \le r$이므로 $d(p, \gamma(p)) \le 2r$이다. 이런 $\gamma$는 유한 개이고, $\mathfrak{H}$의 콤팩트 부분집합은 유계이므로 어떤 $K$에 포함된다.

$\Gamma' \subseteq \Gamma$이고 $V$가 $\gamma \in \Gamma'$마다 둔 $\gamma D$의 합집합이라 하자. $z \notin V$이고 $r = d(z, p) + 1$이라 하자. 중심이 $p$이고 반지름이 $r$인 열린 쌍곡 원판 $B$와 만나는 $\gamma D$($\gamma \in \Gamma'$)는 유한 개이므로 그 합집합 $V'$은 닫힌집합이다. $B - V'$은 $z$를 원소로 갖는 열린집합이고 $V$와 만나지 않는다. 따라서 $\mathfrak{H} - V$는 열린집합이다.

**8의 증명.** 자연수 $n$에 대하여 $\operatorname{Box}_n$은 콤팩트이므로 중심이 $p$인 닫힌 쌍곡 원판 $K$에 포함된다. (2)의 $\Phi$를 잡고 $P$를 $\gamma \in \Phi$마다 둔 $H_\gamma$의 교집합($\Phi = \emptyset$이면 $\mathfrak{H}$)이라 하면 $D \cap \operatorname{Box}_n = P \cap \operatorname{Box}_n$이다. $P$의 점 가운데 어느 $L_\gamma$($\gamma \in \Phi$)에도 들지 않는 것은 유한 개의 열린집합 $H_\gamma - L_\gamma$의 교집합에 들므로 $P$의 내부에 든다. 따라서 닫힌집합 $P$의 $\mathfrak{H}$에서의 경계는 유한 개의 쌍곡 직선의 합집합에 포함되고, [[invariance-of-hyperbolic-area|쌍곡 넓이의 가법성과 불변]]의 (3)의 (ii)에 의해 $P \cap \operatorname{Box}_n$의 유클리드 넓이가 있다($\Phi = \emptyset$이면 경계는 공집합이고 그 넓이는 $0$이다). $D$가 콤팩트이면 $D$는 어떤 $\operatorname{Box}_n$에 포함되므로 유클리드 넓이가 있고, 쌍곡 넓이의 (2)에 의해 쌍곡 넓이를 갖는다.
:::

## 예시와 반례

:::example[쌍곡 반사 하나가 만드는 군]
$L$이 쌍곡 직선이고 $\Gamma = \{1, \operatorname{Ref}_L\}$이며 $p \notin L$이라 합시다. [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 (5)에 의해 $p$와 $\operatorname{Ref}_L(p)$의 쌍곡 수직이등분선은 $L$입니다. 따라서 $\operatorname{Vor}_\Gamma(p)$는 $L$을 경계 직선으로 갖고 $p$를 원소로 갖는 닫힌 쌍곡 반평면입니다.
:::

:::counterexample[안정자가 자명하지 않은 점에서 같은 식을 쓰면]
앞의 예에서 $p \in L$이면 $\operatorname{Ref}_L(p) = p$이므로 정의의 부등식은 언제나 성립하고 집합은 $\mathfrak{H}$ 전체가 됩니다. $1$과 $\operatorname{Ref}_L$로 옮긴 두 집합이 모두 $\mathfrak{H}$이니 (6)이 성립하지 않습니다. 그래서 $\Gamma_p = \{1\}$인 점에서만 디리클레 영역을 말합니다.
:::

:::example[가로로 미는 군에서 계산하기]
$\Gamma$가 $z$에서의 값이 $z + n$인 함수 전체($n$은 정수)의 군이고 $p = i$라 합시다. $i$와 $i + n$은 허수부가 같으므로 $d_{\mathfrak{H}}(z, i) \le d_{\mathfrak{H}}(z, i + n)$은 $|z - i| \le |z - i - n|$과 같고, $\operatorname{Vor}_\Gamma(i) = \{z \in \mathfrak{H} : |\operatorname{Re} z| \le \tfrac{1}{2}\}$입니다. 이 집합은 콤팩트가 아닙니다. 조건 가운데 $n = 1$과 $n = -1$인 것만 남겨도 같은 집합입니다.
:::

## 확인 질문

:::check[$D$의 점 $z$에서 $d_{\mathfrak{H}}(z, p) = d_{\mathfrak{H}}(z, \gamma(p))$이면 $\gamma^{-1}(z)$는 어디에 드는가?]
$D$에 듭니다. $\gamma = 1$이면 분명합니다. $\gamma \ne 1$이면 $z \in D \cap L_\gamma$이므로 (6)에 의해 $z \in \gamma D$이고, 따라서 $\gamma^{-1}(z) \in D$입니다.
:::

:::check[$\Gamma$가 무한군일 때 $D$의 내부의 점은 몇 개의 $\gamma D$에 드는가?]
하나입니다. $z$가 $D$의 내부의 점이고 $\gamma \ne 1$이면 (6)에 의해 $z \notin \gamma D$입니다. $\Gamma$가 무한군인지는 상관이 없습니다.
:::
