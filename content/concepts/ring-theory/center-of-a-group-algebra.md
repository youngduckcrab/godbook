---
title: 군대수의 중심과 복소 군대수의 분해
title_en: The Center of a Group Algebra and the Decomposition over the Complex Numbers
aliases: [류합, 군대수의 중심, 복소 군대수의 분해, 중심 멱등원과 기약 지표, class sums, center of the group algebra, central idempotents of the group algebra]
kind: theorem
field: ring-theory
msc: ["16S34", "20C05", "20C15"]
level: undergrad
summary: 켤레류의 원소를 모두 더한 것들이 군대수의 중심의 기저임을 보이고, 대수적으로 닫힌 체에서 단순가군의 종류의 수가 켤레류의 수와 같음을 얻는다. 복소수체에서는 군대수를 기약 표현마다 하나씩 있는 행렬환의 직곱으로 나누고, 그 조각의 단위원을 지표로 적는다.
requires: [field, group-algebra, center-and-opposite-ring, conjugacy-class, sums-over-a-finite-group, central-character-is-integral, composition-series-of-a-left-module, algebraically-closed-field, irreducible-characters, irreducible-representation, direct-product-of-rings, isotypic-components, direct-sum-of-left-modules, maschke-theorem-for-group-algebras, ideals-and-center-of-a-semisimple-ring, burnside-theorem-on-matrix-algebras, regular-representation-decomposition, linear-maps-over-a-field, schur-lemma-consequences, character-of-inverse, matrix-ring-over-a-ring, semisimple-module]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "3.1절, Theorem 3.1 (ii), p.33; 3.2절, Theorem 3.5, Corollary 3.6, p.34; 3.3절의 3번, pp.35–36; 3.5절, Theorem 3.8 과 증명, p.37, 그 뒤의 Exercise, p.38; 4.4절, Proposition 4.17 의 증명, p.51"
    checked: original
    note: "출처의 Theorem 3.1 (ii) 가 이 항목의 (3)의 동형이고 Corollary 3.6 이 (2)의 개수이다. 출처는 지표가 류함수의 공간의 기저라는 것으로 개수를 센다. 이 항목은 류합이 중심의 기저라는 것과 반단순환의 중심의 차원으로 센다. 류합이 중심에 든다는 것은 Proposition 4.17 의 증명에 있다. p.38 의 Exercise 의 ψ_i 가 (4)의 e_χ 이고, 출처는 그것이 기약 표현마다 항등이나 0 으로 작용한다는 것과 서로 곱하면 0 인 멱등원이라는 것을 문제로 낸다. 예시 '자명한 지표의 멱등원'의 원소는 Theorem 3.8 의 증명에 나오는 P 이고, 예시 '직교 관계를 다시 읽기'의 결론은 기약 지표에 대한 Theorem 3.8 이다. 둘째 확인 질문의 계산은 3.3절의 3번이 사원수군의 기약 표현의 차원을 구하는 것과 같다. (3)의 동형과 (4)는 이 사이트의 지표 이론의 항목을 인용해 이 항목에서 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한군이고 $e$가 그 항등원이며 $k$가 [[field|체]]라 하자. [[group-algebra|군대수]] $k[G]$를 쓰고, 중심 $Z(k[G])$는 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. $G$의 [[conjugacy-class|켤레류]] 전체의 집합 $\mathcal{K}$는 [[sums-over-a-finite-group|유한군 위의 합의 바꿔 쓰기]]의 (5)의 것이고, $C, D, E \in \mathcal{K}$에 대한 $0$ 이상의 정수 $\kappa(C, D, E)$는 [[central-character-is-integral|류합의 스칼라는 대수적 정수]]의 (1)의 것이다. $C \in \mathcal{K}$에 대하여
$$
z_C = \sum_{g \in C} g \in k[G]
$$
로 쓰고 $C$의 **류합**(class sum)이라 한다. 단순가군은 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것이다.

1. (중심) $k$는 아무 체여도 된다.
   - (i) $\sum_{g \in G} a_g g$가 $Z(k[G])$에 속하는 것은 정확히 $g$와 $h$가 켤레이면 $a_g = a_h$일 때이다. 류합 $z_C$($C \in \mathcal{K}$)를 늘어놓은 열은 $Z(k[G])$의 기저이고 $\dim_k Z(k[G]) = |\mathcal{K}|$이다.
   - (ii) $C, D \in \mathcal{K}$이면 $z_Cz_D = \sum_{E \in \mathcal{K}} \kappa(C, D, E) \cdot z_E$이다.
2. (단순가군의 수) $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $k$에서 $|G| \cdot 1 \ne 0$이면, $S_1, \dots, S_r$이 단순 왼쪽 $k[G]$-가군의 종류를 하나씩 모두 담을 때 $r = |\mathcal{K}|$이고 $\sum_{i=1}^{r} (\dim_k S_i)^2 = |G|$이다.

(3)과 (4)에서 $k = \mathbb{C}$이다. $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]]의 유한집합이고, $\chi \in \operatorname{Irr}(G)$마다 지표가 $\chi$인 [[irreducible-representation|기약 표현]] $(V_\chi, \rho_\chi)$를 하나씩 정해 두고 $d_\chi = \dim_{\mathbb{C}} V_\chi$라 한다.

3. (행렬환의 직곱) $\sum_{g \in G} a_g g$를 $\chi$번째 성분이 $\sum_{g \in G} a_g \rho_\chi(g)$인 원소로 보내는 함수
   $$
   \Theta : \mathbb{C}[G] \to \prod_{\chi \in \operatorname{Irr}(G)} L(V_\chi, V_\chi)
   $$
   는 $\mathbb{C}$-대수의 동형사상이다. 오른쪽은 $\operatorname{Irr}(G)$의 원소를 늘어놓아 만든 [[direct-product-of-rings|환의 직곱]]이고 $\prod_{\chi} M_{d_\chi \times d_\chi}(\mathbb{C})$와 동형이다.
4. (중심의 멱등원) $\chi \in \operatorname{Irr}(G)$에 대하여
   $$
   e_\chi = \frac{d_\chi}{|G|} \sum_{g \in G} \chi(g^{-1})\,g \in \mathbb{C}[G]
   $$
   로 쓰자.
   - (i) $\Theta(e_\chi)$는 $\chi$번째 성분이 항등함수이고 나머지 성분이 영사상인 원소이다. 따라서 $e_\chi e_\chi = e_\chi$이고, $\chi \ne \psi$이면 $e_\chi e_\psi = 0$이며, $\sum_{\chi \in \operatorname{Irr}(G)} e_\chi = 1$이다. $e_\chi$를 늘어놓은 열은 $Z(\mathbb{C}[G])$의 기저이고 $|\operatorname{Irr}(G)| = |\mathcal{K}|$이다.
   - (ii) $V$가 유한차원인 왼쪽 $\mathbb{C}[G]$-가군이면 $e_\chi V = \{e_\chi v : v \in V\}$는 $V$의 $V_\chi$-[[isotypic-components|등형 성분]]이고, $V$는 이 $e_\chi V$들의 [[direct-sum-of-left-modules|내부 직합]]이다. $\mathbb{C}[G]e_\chi$는 $\mathbb{C}[G]$의 양쪽 아이디얼이고 정칙 표현의 $V_\chi$-등형 성분이며 $d_\chi^2$차원이다.
:::

:::english
Let $G$ be a finite group with identity $e$ and let $k$ be a field. We use the group algebra $k[G]$; the center $Z(k[G])$ is that of the entry on the center and the opposite ring. The set $\mathcal{K}$ of all conjugacy classes of $G$ is that of (5) of the entry on sums over a finite group, and for $C, D, E \in \mathcal{K}$ the integer $\kappa(C, D, E) \ge 0$ is that of (1) of the entry showing that the scalars of class sums are algebraic integers. For $C \in \mathcal{K}$ write
$$
z_C = \sum_{g \in C} g \in k[G]
$$
and call it the **class sum** of $C$. Simple modules are those of the entry on composition series of a left module.

1. (Center) Here $k$ may be any field.
   - (i) $\sum_{g \in G} a_g g$ belongs to $Z(k[G])$ exactly when $a_g = a_h$ whenever $g$ and $h$ are conjugate. The class sums $z_C$ ($C \in \mathcal{K}$), listed in some order, form a basis of $Z(k[G])$, and $\dim_k Z(k[G]) = |\mathcal{K}|$.
   - (ii) If $C, D \in \mathcal{K}$, then $z_Cz_D = \sum_{E \in \mathcal{K}} \kappa(C, D, E) \cdot z_E$.
2. (Number of simple modules) If $k$ is algebraically closed and $|G| \cdot 1 \ne 0$ in $k$, and $S_1, \dots, S_r$ contain each type of simple left $k[G]$-module exactly once, then $r = |\mathcal{K}|$ and $\sum_{i=1}^{r} (\dim_k S_i)^2 = |G|$.

In (3) and (4), $k = \mathbb{C}$. $\operatorname{Irr}(G)$ is the finite set of all irreducible characters, and for each $\chi \in \operatorname{Irr}(G)$ we fix one irreducible representation $(V_\chi, \rho_\chi)$ with character $\chi$ and put $d_\chi = \dim_{\mathbb{C}} V_\chi$.

3. (Product of matrix rings) The function
   $$
   \Theta : \mathbb{C}[G] \to \prod_{\chi \in \operatorname{Irr}(G)} L(V_\chi, V_\chi)
   $$
   sending $\sum_{g \in G} a_g g$ to the element whose $\chi$-th component is $\sum_{g \in G} a_g \rho_\chi(g)$ is an isomorphism of $\mathbb{C}$-algebras. The right-hand side is the direct product of rings formed by listing the elements of $\operatorname{Irr}(G)$, and it is isomorphic to $\prod_{\chi} M_{d_\chi \times d_\chi}(\mathbb{C})$.
4. (Central idempotents) For $\chi \in \operatorname{Irr}(G)$ write
   $$
   e_\chi = \frac{d_\chi}{|G|} \sum_{g \in G} \chi(g^{-1})\,g \in \mathbb{C}[G].
   $$
   - (i) $\Theta(e_\chi)$ is the element whose $\chi$-th component is the identity map and whose other components are zero maps. Hence $e_\chi e_\chi = e_\chi$, $e_\chi e_\psi = 0$ if $\chi \ne \psi$, and $\sum_{\chi \in \operatorname{Irr}(G)} e_\chi = 1$. The $e_\chi$, listed in some order, form a basis of $Z(\mathbb{C}[G])$, and $|\operatorname{Irr}(G)| = |\mathcal{K}|$.
   - (ii) If $V$ is a finite-dimensional left $\mathbb{C}[G]$-module, then $e_\chi V = \{e_\chi v : v \in V\}$ is the $V_\chi$-isotypic component of $V$, and $V$ is the internal direct sum of these $e_\chi V$. $\mathbb{C}[G]e_\chi$ is a two-sided ideal of $\mathbb{C}[G]$; it is the $V_\chi$-isotypic component of the regular representation and has dimension $d_\chi^2$.
:::

## 직관

어떤 원소가 군대수의 모든 원소와 교환되려면 군의 원소 $h$ 하나하나와 교환되면 됩니다. $hzh^{-1} = z$라는 뜻이고, $h$로 켤레를 취하면 $z$의 계수들이 켤레류 안에서 자리를 옮깁니다. 그래도 변하지 않으려면 한 켤레류 안의 계수가 모두 같아야 합니다. 그래서 중심의 원소는 켤레류마다 숫자를 하나씩 적은 것입니다.

한편 대수적으로 닫힌 체 위의 유한차원 반단순 대수는 그 체 위의 행렬환의 직곱이고, 중심은 조각마다 스칼라행렬 하나씩입니다. 조각의 수가 단순가군의 종류의 수이므로, 같은 중심을 두 가지로 센 결과가 (2)입니다. 기약 표현의 수와 켤레류의 수가 같다는 것은 이미 [[characters-span-class-functions|류함수의 공간]]을 살필 때 지표로 증명했습니다. 여기서는 같은 사실이 중심의 차원이라는 한 줄로 읽힙니다.

중심의 기저는 두 벌입니다. 하나는 군에서 온 류합이고, 하나는 행렬환 조각에서 온 $e_\chi$입니다. $e_\chi$를 류합으로 적을 때의 계수는 지표의 값에 정해진 수를 곱한 것입니다. 가군 $V$에 $e_\chi$를 곱하면 $V_\chi$와 동형인 조각들만 남으므로, $e_\chi$는 표현에서 원하는 성분만 걸러 내는 식이기도 합니다.

## 증명

:::idea
(1)은 $hzh^{-1}$의 계수를 읽는다. (3)은 서로 다른 단순가군에 대한 전사성과 차원의 비교이다. (4)는 켤레류 위에서 상수인 계수의 합이 기약 표현에서 스칼라가 된다는 사실로 $\rho_\psi(e_\chi)$를 계산한다.
:::

:::hint
$\rho_\psi(e_\chi)$의 스칼라에는 $\sum_{g \in G} \chi(g^{-1})\psi(g)$가 나온다. 이것은 두 지표의 내적의 $|G|$배이다.
:::

:::proof
**1의 증명.** (i) $z = \sum_{g \in G} a_g g$라 하자. $k[G]$의 원소는 $G$의 원소의 일차결합이므로, $z \in Z(k[G])$인 것은 정확히 모든 $h \in G$에서 $hz = zh$, 곧 $hzh^{-1} = z$일 때이다. $hzh^{-1} = \sum_{g \in G} a_g\,hgh^{-1}$에서 $hgh^{-1}$의 계수는 $a_g$이므로, 이것은 모든 $g, h \in G$에서 $a_{hgh^{-1}} = a_g$라는 것과 같다. 곧 계수가 켤레류 위에서 상수라는 것이다. 이때 $z$는 켤레류마다의 계수를 $a_C$로 쓰면 $\sum_{C \in \mathcal{K}} a_C z_C$이다. 켤레류는 [[conjugacy-class|켤레류]]의 (1)에 의해 $G$의 분할이므로, $\sum_{C \in \mathcal{K}} a_C z_C$에서 $g \in C$의 계수는 $a_C$이고 이 합이 $0$이면 모든 $a_C = 0$이다. 따라서 류합들은 $Z(k[G])$의 기저이다.

(ii) $h \in G$에 대하여 $z_Cz_D = \sum_{x \in C}\sum_{y \in D} xy$에서 $h$의 계수는 $xy = h$인 $(x, y) \in C \times D$의 개수에 $1$을 곱한 것이다. 그 개수는 $h$가 속하는 켤레류 $E$에 대하여 $\kappa(C, D, E)$이다.

**2의 증명.** [[maschke-theorem-for-group-algebras|군대수의 마슈케 정리]]의 (1)에 의해 $k[G]$는 반단순 대수이다. [[ideals-and-center-of-a-semisimple-ring|반단순환의 아이디얼과 중심]]의 (4)의 (i)에 의해 $r = \dim_k Z(k[G])$이고 $\sum_{i=1}^{r} (\dim_k S_i)^2 = \dim_k k[G] = |G|$이다. (1)을 쓴다.

**3의 증명.** [[group-algebra|군대수]]의 (3)의 (iii)에 의해 $V_\chi$는 단순 왼쪽 $\mathbb{C}[G]$-가군이고, [[irreducible-characters|기약 지표 전체]]의 (2)에 의해 $\chi \ne \psi$이면 $V_\chi$와 $V_\psi$는 동형이 아니다. $\mathbb{C}$는 대수적으로 닫힌 체이므로 [[burnside-theorem-on-matrix-algebras|행렬대수에 관한 번사이드 정리]]의 (2)의 (i)에 의해 $\Theta$는 전사인 $\mathbb{C}$-대수 준동형이다. 오른쪽의 차원은 $\sum_{\chi} d_\chi^2$이고, 이것은 [[regular-representation-decomposition|정칙 표현의 분해]]의 (2)에 의해 $|G| = \dim_{\mathbb{C}} \mathbb{C}[G]$이다. 차원이 같은 두 공간 사이의 전사인 선형사상은 전단사이므로([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)) $\Theta$는 동형사상이다. $V_\chi$의 기저를 잡으면 $L(V_\chi, V_\chi) \cong M_{d_\chi \times d_\chi}(\mathbb{C})$이다.

**4의 증명.** (i) $\psi \in \operatorname{Irr}(G)$라 하고 $f(g) = \frac{d_\chi}{|G|}\chi(g^{-1})$로 두자. $\chi$는 류함수이고 $(hgh^{-1})^{-1} = hg^{-1}h^{-1}$이므로 $f(hgh^{-1}) = f(g)$이다. [[schur-lemma-consequences|슈어 보조정리의 따름]]의 (4)의 (ii)에 의해
$$
\begin{aligned}
&d_\psi \sum_{g \in G} f(g)\rho_\psi(g) \\
&\quad = \Bigl(\sum_{g \in G} f(g)\psi(g)\Bigr)\, i_{V_\psi}
\end{aligned}
$$
이다. [[character-of-inverse|역원에서의 지표]]의 (3)에 의해 $\sum_{g \in G} \psi(g)\chi(g^{-1}) = |G|\,\langle \psi, \chi \rangle_G$이므로 괄호 안은 $d_\chi\,\langle \psi, \chi \rangle_G$이고, 기약 지표 전체의 (1)에 의해 이것은 $\psi = \chi$이면 $d_\chi$, 아니면 $0$이다. $d_\psi$로 나누면 $\Theta(e_\chi)$의 $\psi$번째 성분은 $\psi = \chi$이면 항등함수, 아니면 영사상이다.

직곱에서 이런 원소들은 멱등원이고, 둘씩 곱하면 $0$이며, 모두 더하면 단위원이다. $\Theta$가 환 동형사상이므로 $e_\chi$도 그렇다. $L(V_\chi, V_\chi)$의 중심은 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (3)에 의해 스칼라배 $c\,i_{V_\chi}$ 전체이므로, 환의 중심과 중심화, 반대환의 (5)에 의해 직곱의 중심은 $\Theta(e_\chi)$들을 기저로 갖는다. 따라서 $e_\chi$들은 $Z(\mathbb{C}[G])$의 기저이고, (1)과 견주면 $|\operatorname{Irr}(G)| = |\mathcal{K}|$이다.

(ii) (1)에 의해 $V$는 단순 부분가군 $U_1, \dots, U_m$의 내부 직합이다. 여기서 군대수의 마슈케 정리의 (2)의 (i)과 [[semisimple-module|반단순가군]]의 (2)를 썼다. $U_j$의 지표를 $\psi$라 하면 $U_j \cong V_\psi$이므로 (i)에 의해 $e_\chi$는 $\psi = \chi$이면 $U_j$에 항등함수로, 아니면 $0$으로 작용한다. 그러므로 $e_\chi V$는 $V_\chi$와 동형인 $U_j$들의 합이고, 등형 성분과 자기준동형환의 (1)의 (i)에 의해 $V_\chi$-등형 성분이다. 각 $U_j$는 정확히 하나의 $\chi$에 들어가므로 $V$는 $e_\chi V$들의 내부 직합이다.

$V = \mathbb{C}[G]$이면 $e_\chi$가 중심의 원소이므로 $e_\chi\mathbb{C}[G] = \mathbb{C}[G]e_\chi$이고 양쪽 아이디얼이다. $\Theta$는 이것을 $\chi$번째가 아닌 성분이 모두 $0$인 원소 전체로 보내므로 차원은 $\dim_{\mathbb{C}} L(V_\chi, V_\chi) = d_\chi^2$이다.
:::

## 예시와 반례

:::example[대칭군 $S_3$의 류합]
$S_3$의 켤레류는 $\{e\}$, 호환 셋, 길이 $3$인 순환치환 둘입니다. 류합을 $1$, $t$, $s$라 하면 호환 둘의 곱은 항등원이거나 길이 $3$인 순환치환이고, 항등원은 세 번, 순환치환 둘은 세 번씩 나옵니다. 곧 $t^2 = 3 + 3s$입니다. 같은 방법으로 $ts = 2t$, $s^2 = 2 + s$입니다. 이 세 식은 정수 계수이므로 모든 체에서 성립합니다.
:::

:::example[자명한 지표의 멱등원]
$\chi$가 모든 값이 $1$인 지표이면 $d_\chi = 1$이고 $e_\chi = \frac{1}{|G|}\sum_{g \in G} g$입니다. 표현 $V$에 곱하면 군에 대한 평균이 되고, $e_\chi V$는 $G$의 모든 원소가 고정하는 벡터 전체입니다.
:::

:::example[직교 관계를 다시 읽기]
$e_\chi e_\psi$에서 항등원 $e$의 계수는 $\frac{d_\chi d_\psi}{|G|^2}\sum_{g \in G}\chi(g^{-1})\psi(g)$입니다. $\chi \ne \psi$이면 $e_\chi e_\psi = 0$이므로 이 합은 $0$입니다. $\chi = \psi$이면 $e_\chi$에서 $e$의 계수 $\frac{d_\chi^2}{|G|}$와 같으므로 이 합은 $|G|$입니다. 곧 멱등원의 식 안에 지표의 직교 관계가 들어 있습니다.
:::

:::counterexample[체가 대수적으로 닫혀 있지 않으면 (2)는 성립하지 않는다]
$G$가 원소가 $3$개인 순환군이면 켤레류는 $3$개입니다. $\mathbb{R}[G] \cong \mathbb{R}[X]/(X^3 - 1)\mathbb{R}[X]$이고 $X^3 - 1 = (X - 1)(X^2 + X + 1)$에서 둘째 인수는 $\mathbb{R}$ 위에서 기약이므로 $\mathbb{R}[G] \cong \mathbb{R} \times \mathbb{C}$입니다. 단순가군은 $\mathbb{R}$과 $\mathbb{C}$의 두 종류뿐입니다. 중심의 차원이 $3$이라는 (1)은 여전히 맞습니다.
:::

## 확인 질문

:::check[$G$가 아벨군이면 (3)은 무엇이 되는가?]
$\mathbb{C}[G]$가 가환환이므로 모든 $d_\chi = 1$이고, $\mathbb{C}[G]$는 $\mathbb{C}$를 $|G|$개 곱한 직곱입니다. 따라서 위수가 같은 두 아벨군의 복소 군대수는 서로 동형입니다.
:::

:::check[켤레류가 $5$개이고 $|G| = 8$인 군의 기약 표현의 차원은 무엇인가?]
$5$개의 자연수의 제곱의 합이 $8$이므로 $1, 1, 1, 1, 2$입니다. $2$가 둘이면 합이 $11$ 이상이고, 하나도 없으면 $5$입니다.
:::
