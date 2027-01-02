---
title: 영역의 불변성
title_en: Invariance of Domain
aliases: [영역 불변성 정리, 브라우어의 영역의 불변성, 열린집합의 불변성, invariance of domain, Brouwer invariance of domain]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55M25", "57N65"]
level: grad
summary: 같은 차원의 유클리드 공간이나 구면 사이에서, 열린집합에서 정한 연속인 단사의 상은 열린집합이고 그 함수는 상으로의 위상동형사상이라는 것을 모든 차원에서 증명한다. 높은 차원의 열린집합에서 낮은 차원의 공간으로 가는 연속인 단사가 없다는 것과, 구면의 연속인 단사 자기 사상이 위상동형사상이라는 것도 얻는다.
requires: [unit-sphere-in-rn, homeomorphism, complements-of-balls-and-spheres, topological-jordan-brouwer-theorem, local-homology-and-dimension, interior-and-closure, continuous-image-of-compact, invariance-of-domain-in-the-plane, injective-surjective-bijective]
sources:
  - ref: isabelle-hol-homology
    loc: "Invariance_of_Domain.thy:1266 (invariance_of_domain_Euclidean_space), 2332 (invariance_of_dimension), 2438 (invariance_of_domain_homeomorphism), 2454 (continuous_image_subset_interior), 2525 (homeomorphic_interiors), 2942 (invariance_of_domain_sphere_affine_set), 2963 (no_embedding_sphere_lowdim)"
    checked: original
    note: "1266 행과 2438 행이 유클리드 공간의 (1), 2332 행이 유클리드 공간으로 가는 (2), 2963 행이 (4)에서 구면에서 유클리드 공간으로 가는 경우에 해당한다. (3)과 이어지는 것은 2454 행과 2525 행이다. 1266 행의 진술은 0차원도 포함한다. 이 항목은 조르당–브라우어 분리 정리에서 성분이 정확히 둘이라는 것을 써서 증명한다."
  - ref: chen-napkin
    loc: "Excision and relative homology 장, Invariance of dimension 절, tex/homology/excision.tex:464–501"
    checked: original
    note: "출처는 열린집합 사이의 위상동형에서 차원이 같다는 것까지 다룬다. (2)는 위상동형을 연속인 단사로 약하게 한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$은 정수이고, $E$와 $E'$은 각각 $\mathbb{R}^n$이거나 [[unit-sphere-in-rn|단위구면]] $\mathbb{S}^n$이다. 둘은 달라도 된다. 단사는 [[injective-surjective-bijective|단사, 전사, 전단사]], 위상동형사상은 [[homeomorphism|위상동형사상]], 내부는 [[interior-and-closure|내부와 폐포]]의 것이다.

다음이 성립한다.

1. (**영역의 불변성**) $U \subseteq E$가 열린집합이고 $f : U \to E'$이 연속이고 단사이면, $f(U)$는 $E'$의 열린집합이고 $f$를 $U$에서 $f(U)$로의 함수로 본 것은 위상동형사상이다.
2. (차원을 낮출 수 없다) $m > n$이고 $U$가 $\mathbb{R}^m$의 공집합이 아닌 열린집합이면 $U$에서 $E'$으로 가는 연속인 단사는 없다.
3. (내부는 내부로) $X \subseteq E$, $Y \subseteq E'$이고 $h : X \to Y$가 위상동형사상이면, $h$는 $X$의 $E$에서의 내부를 $Y$의 $E'$에서의 내부로 보내고 그 위로의 전단사를 준다. 특히 $X$가 $E$의 열린집합인 것은 $Y$가 $E'$의 열린집합인 것과 같다.
4. (구면) $\mathbb{S}^n$에서 $\mathbb{S}^n$으로 가는 연속인 단사는 위상동형사상이다. $m \ge n$이면 $\mathbb{S}^m$에서 $\mathbb{R}^n$으로 가는 연속인 단사는 없고, $m > n$이면 $\mathbb{S}^m$에서 $\mathbb{S}^n$으로 가는 연속인 단사는 없다.
:::

:::english
Let $n \ge 1$ be an integer, and let each of $E$ and $E'$ be $\mathbb{R}^n$ or the unit sphere $\mathbb{S}^n$; they may be different.

The following hold.

1. (**Invariance of domain**) If $U \subseteq E$ is open and $f : U \to E'$ is continuous and injective, then $f(U)$ is open in $E'$ and $f$ is a homeomorphism from $U$ onto $f(U)$.
2. (Dimension cannot be lowered) If $m > n$ and $U$ is a nonempty open set of $\mathbb{R}^m$, there is no continuous injection from $U$ to $E'$.
3. (Interior goes to interior) If $X \subseteq E$, $Y \subseteq E'$ and $h : X \to Y$ is a homeomorphism, then $h$ maps the interior of $X$ in $E$ bijectively onto the interior of $Y$ in $E'$. In particular $X$ is open in $E$ if and only if $Y$ is open in $E'$.
4. (Spheres) A continuous injection from $\mathbb{S}^n$ to $\mathbb{S}^n$ is a homeomorphism. If $m \ge n$ there is no continuous injection from $\mathbb{S}^m$ to $\mathbb{R}^n$, and if $m > n$ there is no continuous injection from $\mathbb{S}^m$ to $\mathbb{S}^n$.
:::

## 직관

연속인 단사는 대개 상의 모양을 보장하지 않습니다. 반열린구간 $[0, 1)$을 원에 감는 함수는 연속인 전단사이지만 위상동형이 아닙니다. 이 정리는 같은 차원의 열린집합에서 출발하면 그런 일이 없다고 말합니다. 역함수의 연속을 따로 확인할 필요가 없습니다.

미분가능하고 미분이 가역이면 역함수 정리가 상이 열려 있다는 것을 줍니다. 여기서는 미분이 없습니다. 그 대신 작은 공 하나와 그 경계 구면을 봅니다. 공의 경계를 옮긴 것은 구면을 두 조각으로 나눕니다. 공의 안쪽을 옮긴 것과 공 전체를 옮긴 것의 바깥도 여집합을 연결된 두 조각으로 나눕니다. 그러므로 둘은 같은 분할이고, 안쪽의 상은 열린집합인 성분입니다.

평면에서는 [[invariance-of-domain-in-the-plane|평면에서의 영역의 불변성]]을 조르당 곡선 정리로 증명했습니다. 생각은 같고, 여기서는 모든 차원의 조르당–브라우어 정리를 씁니다.

## 증명

:::idea
닫힌 공 $B$를 하나 잡는다. $\mathbb{S}^n - f(\partial B)$의 성분은 정확히 둘이고, $f(B)$의 안쪽 부분과 $\mathbb{S}^n - f(B)$는 각각 경로연결이므로 이 둘이 성분이다.
:::

:::hint
$E' = \mathbb{R}^n$이면 입체사영의 역으로 $\mathbb{S}^n$의 열린집합으로 옮겨 생각하십시오.
:::

:::hint
(2)는 $\mathbb{R}^n$을 $\mathbb{R}^m$ 안의 $\mathbb{R}^n \times \{0\}$으로 보면 (1)에서 나옵니다.
:::

:::proof
$a \in \mathbb{S}^n$마다 [[complements-of-balls-and-spheres|구면에서 공과 구면을 뺀 여집합]]의 (1)의 (i)이 주는 위상동형사상 $\theta_a : \mathbb{R}^n \to \mathbb{S}^n - \{a\}$를 하나 잡을 수 있다. $\mathbb{S}^n - \{a\}$는 $\mathbb{S}^n$의 열린집합이다.

**(1).** *$E = \mathbb{R}^n$, $E' = \mathbb{S}^n$일 때.* $c \in U$라 하고 닫힌 공 $B = C(c, r) \subseteq U$, $r > 0$을 잡는다. $B^\circ = B(c, r)$, $\Sigma = \{x : \lVert x - c \rVert = r\}$이라 하자. $B$는 콤팩트하고 $f$는 연속인 단사이며 $\mathbb{S}^n$은 하우스도르프 공간이므로 [[continuous-image-of-compact|콤팩트 집합의 연속인 상]]의 (3)에 의해 $f$는 $B$에서 $f(B)$로의 위상동형사상이다. 따라서 $f(B)$는 $[0, 1]^n$과, $f(\Sigma)$는 $\mathbb{S}^{n-1}$과 위상동형이고 둘 다 닫힌집합이다. $f$가 단사이므로
$$
\begin{aligned}
&\mathbb{S}^n - f(\Sigma) \\
&= f(B^\circ) \cup \bigl(\mathbb{S}^n - f(B)\bigr)
\end{aligned}
$$
이고 오른쪽의 둘은 서로소이다. $f(B^\circ)$는 경로연결인 집합의 연속함수에 의한 상이므로 공집합이 아니고 경로연결이며, $\mathbb{S}^n - f(B)$는 앞 정리의 (2)에 의해 그렇다. [[topological-jordan-brouwer-theorem|조르당–브라우어 분리 정리 (연속인 경우)]]의 (1)에 의해 왼쪽의 경로 성분은 정확히 둘이고 열린집합이다. $f(B^\circ)$와 $\mathbb{S}^n - f(B)$는 각각 한 성분에 포함되고 합집합이 전체이므로 서로 다른 성분에 포함되며 그 성분과 같다. 그러므로 $f(B^\circ)$는 $\mathbb{S}^n$의 열린집합이고 $f(c) \in f(B^\circ) \subseteq f(U)$이다. $c$는 $U$의 아무 점이므로 $f(U)$는 열린집합이다.

*다른 경우.* $E' = \mathbb{R}^n$이면 $\theta_a \circ f$에 위의 결과를 쓴다. $\theta_a(f(U))$가 $\mathbb{S}^n$의 열린집합이므로 $f(U)$는 $\mathbb{R}^n$의 열린집합이다. $E = \mathbb{S}^n$이면 $U$는 두 열린집합 $U - \{a\}$와 $U - \{-a\}$의 합집합이고, $\theta_a^{-1}(U - \{a\})$는 $\mathbb{R}^n$의 열린집합이므로 $f \circ \theta_a$에 앞의 결과를 쓰면 $f(U - \{a\})$는 열린집합이다. $-a$에서도 같다.

*위상동형.* $U$의 열린 부분집합 $U'$에 지금까지의 결과를 쓰면 $f(U')$은 $E'$의 열린집합이다. 곧 $f$의 역함수 $f(U) \to U$는 연속이다.

**(2).** $f : U \to E'$이 연속인 단사라 하자. $E' = \mathbb{S}^n$이면 $u_0 \in U$와 $f(u_0) \ne b$인 $b \in \mathbb{S}^n$을 잡는다. $U_1 = \{u \in U : f(u) \ne b\}$는 $u_0$을 품는 열린집합이고, $\theta_b^{-1} \circ f$는 $U_1$에서 $\mathbb{R}^n$으로 가는 연속인 단사이다. 그러므로 $E' = \mathbb{R}^n$이라 해도 된다. $y$를 $(y, 0) \in \mathbb{R}^m$으로 보내는 함수를 $f$에 합성하면 $U$에서 $\mathbb{R}^m$으로 가는 연속인 단사를 얻고, (1)에 의해 그 상은 $\mathbb{R}^m$의 공집합이 아닌 열린집합이다. 그러나 상의 모든 점은 마지막 좌표가 $0$이므로 상은 $\mathbb{R}^m$의 어떤 열린 공도 품지 않는다. 모순이다.

**(3).** $X$의 내부를 $X_1$이라 하자. $h|_{X_1} : X_1 \to E'$은 연속인 단사이므로 (1)에 의해 $h(X_1)$은 $E'$의 열린집합이고 $Y$에 포함된다. 따라서 $h(X_1)$은 $Y$의 내부에 포함된다. $h^{-1}$에도 같은 것을 쓴다. 마지막 문장은 집합이 열려 있는 것이 자기 내부와 같은 것이기 때문이다.

**(4).** $f : \mathbb{S}^n \to \mathbb{S}^n$이 연속인 단사이면 정의역이 콤팩트하고 공역이 하우스도르프 공간이므로 $f$는 상 $S$로의 위상동형사상이고, 앞 정리의 (4)에 의해 $S = \mathbb{S}^n$이다. $f : \mathbb{S}^n \to \mathbb{R}^n$이 연속인 단사라면 $\theta_a \circ f : \mathbb{S}^n \to \mathbb{S}^n$은 연속인 단사이고 $a$를 값으로 갖지 않으므로 방금 보인 것에 어긋난다. $m > n$이고 $f$가 $\mathbb{S}^m$에서 $\mathbb{R}^n$이나 $\mathbb{S}^n$으로 가는 연속인 단사라면, $\mathbb{S}^m$의 한 점을 뺀 열린집합을 $\mathbb{R}^m$과 위상동형사상으로 바꾸어 $\mathbb{R}^m$에서 그 공간으로 가는 연속인 단사를 얻으므로 (2)에 어긋난다.
:::

## 예시와 반례

:::example[위상동형의 판정]
$f : \mathbb{R}^n \to \mathbb{R}^n$이 연속인 전단사이면 (1)에 의해 위상동형사상입니다. $n = 1$에서는 연속인 단사가 순증가하거나 순감소한다는 것에서 나오는 사실입니다.
:::

:::example[경계가 있는 모양의 구별]
(3)에서 $E = E' = \mathbb{R}^n$이라 합시다. 닫힌 공 $\mathbb{B}^n$에서 자신으로 가는 위상동형사상은 안쪽의 점을 안쪽의 점으로, $\mathbb{S}^{n-1}$의 점을 $\mathbb{S}^{n-1}$의 점으로 보냅니다.
:::

:::counterexample[정의역이 열린집합이 아니면]
$t$를 $(\cos 2\pi t, \sin 2\pi t)$로 보내는 $[0, 1)$에서 $\mathbb{S}^1$로의 함수는 연속인 전단사이지만 위상동형사상이 아닙니다. 상은 $\mathbb{S}^1$의 열린집합이지만 정의역이 $\mathbb{R}^1$의 열린집합이 아니므로 (1)을 쓸 수 없습니다.
:::

:::counterexample[단사가 아니면]
$\mathbb{R}^1$에서 $f(x) = x^2$은 연속이지만 $f(\mathbb{R}^1)$은 $0$ 이상인 수 전체이고 열린집합이 아닙니다.
:::

:::counterexample[공역의 차원이 높으면]
$t$를 $(t, 0)$으로 보내는 $\mathbb{R}^1$에서 $\mathbb{R}^2$로의 함수는 연속인 단사이지만 상이 $\mathbb{R}^2$의 열린집합이 아닙니다. (1)은 정의역과 공역의 차원이 같다는 것을 씁니다.
:::

## 확인 질문

:::check[차원의 불변성과의 관계]
(2)에서 [[local-homology-and-dimension|국소 호몰로지와 차원의 불변성]]의 (4)를 다시 얻어 보십시오.

---

$U \subseteq \mathbb{R}^m$과 $V \subseteq \mathbb{R}^n$이 공집합이 아닌 열린집합이고 위상동형이면, $U$에서 $\mathbb{R}^n$으로 가는 연속인 단사와 $V$에서 $\mathbb{R}^m$으로 가는 연속인 단사가 있습니다. (2)에 의해 $m > n$도 $n > m$도 아니므로 $m = n$입니다. (2)는 단사이기만 한 함수까지 다루므로 더 강합니다.
:::

:::check[$n = 1$에서 증명을 따라가기]
$n = 1$이면 (1)의 증명의 $\Sigma$와 $\mathbb{S}^1 - f(\Sigma)$는 무엇입니까?

---

$\Sigma = \{c - r, c + r\}$은 두 점이고 $\mathbb{S}^1$에서 두 점을 빼면 열린 호 둘이 남습니다. $f(B^\circ)$는 그 가운데 하나입니다.
:::
