---
title: 리스 사영
title_en: Riesz Projections
aliases: [리스 사영, 스펙트럼 사영, 스펙트럼의 분리된 조각, Riesz projection, spectral projection, separation of the spectrum]
kind: theorem
field: functional-analysis
msc: ["47A60", "47A10"]
level: grad
summary: 작용소의 스펙트럼이 서로 떨어진 두 닫힌 조각으로 나뉘면 공간도 작용소에 불변인 두 닫힌 부분공간의 직합으로 나뉘고, 제한한 작용소의 스펙트럼이 각각 그 조각이 된다는 정리. 고립된 점에서는 부분공간을 벡터의 크기로 묘사하고, 행렬에서는 일반화된 고유공간, 자기수반작용소에서는 고유공간으로의 직교사영이 나온다.
requires: [spectrum-of-an-operator, banach-algebra, holomorphic-functional-calculus, invariant-subspace-over-a-field, jordan-chevalley-decomposition-over-c, self-adjoint-operator, orthogonal-decomposition-of-a-hilbert-space, distance-to-a-set, compact-subsets-of-complex-plane, spectral-radius-in-a-banach-algebra, spectrum-of-a-self-adjoint-operator]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "6.2.2 Holomorphic calculus, 식 (6.2.10) (p.147)과 Theorem 6.9 (i)–(iii) (p.148); 4.4.3절의 Theorem 4.10 (p.109)"
    checked: original
    note: "이 항목은 출처의 함수 계산에 스펙트럼의 한 조각에서 1, 나머지에서 0 인 함수를 넣은 것이다. Theorem 4.10 은 L² 에서 처음부터 x 까지 적분하는 작용소의 스펙트럼이 {0} 이고 고윳값이 없다는 것이다. '고립된 점이지만 고윳값이 아닌 경우'는 같은 식의 작용소를 연속함수의 공간에서 쓴다."
  - ref: waterstraat-fredholm-operators
    loc: "1.3절의 리스 사영의 구성과 Theorem 1.3.4 (p.18), 그 뒤의 문단 (p.19); Lemma 2.2.6 (p.28)"
    checked: original
    note: "(1)의 (i), (ii)와 (2)에 해당하는 진술이 있고, p.19 에서 리스 사영이라는 이름을 붙인다. 상이 유한차원이면 고립점이 고윳값이라는 문단은 (4), 자기수반작용소에 대한 Lemma 2.2.6 은 (5)와 겹친다. 출처는 정의역이 부분공간인 닫힌 작용소를 다루고 Theorem 1.3.4 와 Lemma 2.2.6 의 증명을 다른 책에 맡긴다."
  - ref: thill-normed-star-algebras
    loc: "(35.8) (p.151)"
    checked: original
    note: "정규작용소의 스펙트럼의 고립점이 고윳값이라는 것을 사영값 측도로 보인다. 자기수반인 경우가 (5)와 겹친다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
작용소의 스펙트럼 $\operatorname{Sp}(T)$와 고윳값은 [[spectrum-of-an-operator|작용소의 스펙트럼]], 바나흐 대수 $\mathscr{L}(X)$는 [[banach-algebra|바나흐 대수]]의 (4)의 것이다. 정칙함수에 작용소를 대입한 $f(T)$, $\mathcal{O}(U)$, "$U$ 안에서 한 번 감는다"는 [[holomorphic-functional-calculus|정칙 함수 계산]]의 것이다. $T$-불변인 부분공간과 제한한 사상 $T|_E$는 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 것이다.

$X \ne \{0_X\}$는 $\mathbb{C}$ 위의 바나흐 공간이고 $T \in \mathscr{L}(X)$이다. 부분집합 $\sigma \subseteq \operatorname{Sp}(T)$에 대하여 $\sigma$와 $\operatorname{Sp}(T) - \sigma$가 둘 다 $\mathbb{C}$의 닫힌집합일 때 $\sigma$를 $\operatorname{Sp}(T)$의 **분리된 조각**이라 한다. $\emptyset$과 $\operatorname{Sp}(T)$는 분리된 조각이다. $\sigma$가 분리된 조각이면 $\sigma \subseteq U_1$, $\operatorname{Sp}(T) - \sigma \subseteq U_2$이고 서로소인 열린집합 $U_1$, $U_2$가 있다. $U_1$에서 $1$, $U_2$에서 $0$인 함수 $\chi \in \mathcal{O}(U_1 \cup U_2)$에 $T$를 대입한
$$
P_\sigma = \chi(T)
$$
를 $T$와 $\sigma$의 **리스 사영**(Riesz projection)이라 한다.

아래에서 $\sigma$와 $\tau$는 분리된 조각이다. 다음이 성립한다.

1. (사영)
   - (i) $P_\sigma$는 $U_1$, $U_2$를 어떻게 잡아도 같다. $\boldsymbol{\Gamma}$가 $U_1$ 안에서 $\sigma$를 한 번 감으면
     $$
     P_\sigma = \frac{1}{2\pi i} \int_{\boldsymbol{\Gamma}} (\zeta i_X - T)^{-1}\, d\zeta
     $$
     이다.
   - (ii) $P_\sigma P_\tau = P_{\sigma \cap \tau}$이다. 특히 $P_\sigma^2 = P_\sigma$이다. 또 $P_\emptyset = o$이고 $P_\sigma + P_{\operatorname{Sp}(T) - \sigma} = i_X$이다.
   - (iii) $P_\sigma$는 $T$와 교환하는 모든 작용소 $R \in \mathscr{L}(X)$와 교환한다.
2. (공간의 분해) $E = \operatorname{Ran} P_\sigma$, $F = \operatorname{Ker} P_\sigma$라 하자.
   - (i) $E$와 $F$는 $T$-불변인 닫힌 부분공간이고, 모든 $x \in X$는 $x = y + z$($y \in E$, $z \in F$)로 정확히 한 가지로 쓰인다.
   - (ii) $\operatorname{Sp}(T|_E) = \sigma$이고 $\operatorname{Sp}(T|_F) = \operatorname{Sp}(T) - \sigma$이다. 따라서 $E = \{0_X\}$인 것은 정확히 $\sigma = \emptyset$일 때이다.
   - (iii) $U$가 $\operatorname{Sp}(T)$를 포함하는 열린집합이고 $f \in \mathcal{O}(U)$이며 $\sigma \ne \emptyset$이면, $f(T)|_E = f(T|_E)$이다.
3. (고립된 점) $\mu \in \operatorname{Sp}(T)$이고 $\{\mu\}$가 분리된 조각이라 하자. $P = P_{\{\mu\}}$, $N = T - \mu i_X$라 하면 $\operatorname{Ran} P$는 $\sqrt[n]{\lVert N^nx \rVert_X}$가 $n \to \infty$일 때 $0$으로 수렴하는 $x \in X$ 전체의 집합이다. 특히 모든 자연수 $m$에서 $\operatorname{Ker} N^m \subseteq \operatorname{Ran} P$이다.
4. (고윳값이 되는 경우) (3)의 가정에서 $m$이 자연수이고 $N^mP = o$이면 $\operatorname{Ran} P = \operatorname{Ker} N^m$이고 $\mu$는 $T$의 고윳값이다. $\operatorname{Ran} P$의 차원이 유한하고 $d$이면 $m = d$에서 $N^mP = o$이다. 특히 $X$의 차원이 유한하고 $D$이면 $\operatorname{Sp}(T)$의 모든 점 $\mu$에서 $\operatorname{Ran} P_{\{\mu\}} = \operatorname{Ker}(T - \mu i_X)^D$이고, 이것은 [[jordan-chevalley-decomposition-over-c|복소 선형사상의 조르당–슈발레 분해]]의 일반화된 고유공간 $G_\mu(T)$이다.
5. (자기수반작용소) $X = H$가 $\mathbb{C}$ 위의 힐베르트 공간이고 $T$가 [[self-adjoint-operator|자기수반]]이라 하자. $\{\mu\}$가 $\operatorname{Sp}(T)$의 공집합이 아닌 분리된 조각이면 $\mu$는 $T$의 고윳값이고, $P_{\{\mu\}}$는 고유공간 $\operatorname{Ker}(T - \mu i_H)$로의 [[orthogonal-decomposition-of-a-hilbert-space|직교사영]]이다.
:::

:::english
The spectrum $\operatorname{Sp}(T)$ and eigenvalues of an operator, the Banach algebra $\mathscr{L}(X)$, the algebras $\mathcal{O}(U)$, the elements $f(T)$ and the phrase "winds once around … in $U$" are as in the preceding entries; invariant subspaces and restrictions $T|_E$ are as in the entry on invariant subspaces over a field.

Let $X \ne \{0_X\}$ be a complex Banach space and $T \in \mathscr{L}(X)$. A subset $\sigma \subseteq \operatorname{Sp}(T)$ is a separated part of the spectrum when $\sigma$ and $\operatorname{Sp}(T) - \sigma$ are both closed in $\mathbb{C}$; the empty set and $\operatorname{Sp}(T)$ are such. Then there are disjoint open sets $U_1 \supseteq \sigma$ and $U_2 \supseteq \operatorname{Sp}(T) - \sigma$. With $\chi \in \mathcal{O}(U_1 \cup U_2)$ equal to $1$ on $U_1$ and $0$ on $U_2$, the operator $P_\sigma = \chi(T)$ is the Riesz projection of $T$ and $\sigma$. Let $\sigma$, $\tau$ be separated parts.

1. (Projection) (i) $P_\sigma$ does not depend on $U_1$, $U_2$, and equals $\frac{1}{2\pi i}\int_{\boldsymbol{\Gamma}} (\zeta i_X - T)^{-1}\,d\zeta$ when $\boldsymbol{\Gamma}$ winds once around $\sigma$ in $U_1$. (ii) $P_\sigma P_\tau = P_{\sigma \cap \tau}$, in particular $P_\sigma^2 = P_\sigma$; also $P_\emptyset = o$ and $P_\sigma + P_{\operatorname{Sp}(T) - \sigma} = i_X$. (iii) $P_\sigma$ commutes with every $R \in \mathscr{L}(X)$ that commutes with $T$.
2. (Decomposition) Let $E = \operatorname{Ran} P_\sigma$ and $F = \operatorname{Ker} P_\sigma$. (i) $E$ and $F$ are closed $T$-invariant subspaces and each $x \in X$ is uniquely $y + z$ with $y \in E$, $z \in F$. (ii) $\operatorname{Sp}(T|_E) = \sigma$ and $\operatorname{Sp}(T|_F) = \operatorname{Sp}(T) - \sigma$; hence $E = \{0_X\}$ exactly when $\sigma = \emptyset$. (iii) If $f \in \mathcal{O}(U)$ with $\operatorname{Sp}(T) \subseteq U$ and $\sigma \ne \emptyset$, then $f(T)|_E = f(T|_E)$.
3. (Isolated points) Let $\mu \in \operatorname{Sp}(T)$ with $\{\mu\}$ a separated part, $P = P_{\{\mu\}}$ and $N = T - \mu i_X$. Then $\operatorname{Ran} P$ is the set of $x \in X$ with $\sqrt[n]{\lVert N^nx \rVert_X} \to 0$. In particular $\operatorname{Ker} N^m \subseteq \operatorname{Ran} P$ for every natural number $m$.
4. (When it is an eigenvalue) In (3), if $N^mP = o$ for a natural number $m$, then $\operatorname{Ran} P = \operatorname{Ker} N^m$ and $\mu$ is an eigenvalue. If $\operatorname{Ran} P$ has finite dimension $d$, then $N^dP = o$. In particular, if $X$ has finite dimension $D$, then $\operatorname{Ran} P_{\{\mu\}} = \operatorname{Ker}(T - \mu i_X)^D$ for every $\mu \in \operatorname{Sp}(T)$, which is the generalized eigenspace $G_\mu(T)$.
5. (Self-adjoint operators) Let $X = H$ be a complex Hilbert space and $T$ self-adjoint. If $\{\mu\}$ is a nonempty separated part of $\operatorname{Sp}(T)$, then $\mu$ is an eigenvalue and $P_{\{\mu\}}$ is the orthogonal projection onto $\operatorname{Ker}(T - \mu i_H)$.
:::

## 직관

대각행렬에서는 고윳값마다 해당하는 좌표만 남기는 사영이 있습니다. 대각화되지 않는 행렬에서도 고윳값마다 일반화된 고유공간이 있고 공간 전체가 그것들의 직합입니다. 무한차원에서는 고윳값이 하나도 없을 수 있어서 고유벡터를 모으는 방법을 쓸 수 없습니다.

정칙 함수 계산은 다른 길을 줍니다. 스펙트럼이 두 섬으로 떨어져 있으면 한 섬에서 $1$, 다른 섬에서 $0$인 함수도 정칙입니다. 두 섬이 떨어져 있어서 이 함수에 끊어진 곳이 없기 때문입니다. 이 함수는 제곱해도 자기 자신이므로 $T$를 대입한 것도 그렇습니다. 제곱해도 그대로인 작용소는 공간을 둘로 나눕니다.

스펙트럼의 한 점이 나머지와 떨어져 있다고 해서 그 점이 고윳값인 것은 아닙니다. 거듭 적분하는 작용소는 스펙트럼이 $\{0\}$이지만 $0$은 고윳값이 아닙니다. 그래서 (3)은 "$N$을 거듭하면 $0$이 되는 벡터" 대신 "$N$을 거듭하면 어떤 등비수열보다도 빨리 작아지는 벡터"로 말합니다.

## 증명

:::idea
$\chi^2 = \chi$에서 $P_\sigma^2 = P_\sigma$가 나온다. $\lambda \notin \sigma$이면 $U_1$에서 $1/(\lambda - z)$이고 $U_2$에서 $0$인 함수를 대입하여 $E$ 위에서의 $\lambda - T$의 역을 얻는다. (3)은 $E$ 위에서 $N$의 스펙트럼 반지름이 $0$이고, $F$ 위에서는 $N$이 가역이라는 것을 쓴다.
:::

:::hint
$X$의 벡터를 $E$와 $F$의 성분으로 나누면, $\lambda i_X - T$가 가역인 것은 정확히 두 제한이 모두 가역일 때이다.
:::

:::hint
(5)에서는 $E$ 위에서 $T - \mu$가 스펙트럼이 $\{0\}$인 자기수반작용소라는 것을 쓰라.
:::

:::proof
$K = \operatorname{Sp}(T)$로 쓴다. $\sigma$와 $K - \sigma$는 서로소인 콤팩트 집합이다. 둘 다 공집합이 아니면 거리의 최솟값 $2\delta > 0$이 있으므로([[distance-to-a-set|점과 집합 사이의 거리]]의 (3), (5)와 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)), 각 집합의 점을 중심으로 하고 반지름이 $\delta$인 열린 공의 합집합을 $U_1$, $U_2$로 잡으면 된다. 하나가 공집합이면 $\emptyset$과 $\mathbb{C}$를 쓴다.

**(1).** (i) 두 쌍 $U_1, U_2$와 $U_1', U_2'$에서 만든 함수는 $K$를 포함하는 열린집합 $(U_1 \cap U_1') \cup (U_2 \cap U_2')$에서 같으므로 정칙 함수 계산의 (1)에 의해 같은 작용소를 준다. $U_2$ 안에서 $K - \sigma$를 한 번 감는 $\boldsymbol{\Gamma}'$을 잡아 $\boldsymbol{\Gamma}$와 $\boldsymbol{\Gamma}'$을 이어 늘어놓은 유한 열을 $\boldsymbol{\Lambda}$라 하자. $\sigma$의 점은 $U_2$ 밖에 있으므로 $\boldsymbol{\Gamma}'$의 감는 수가 $0$이고, $K - \sigma$의 점에서는 $\boldsymbol{\Gamma}$의 감는 수가 $0$이다. 그러므로 $\boldsymbol{\Lambda}$는 $U_1 \cup U_2$ 안에서 $K$를 한 번 감는다. $\chi$는 $\boldsymbol{\Gamma}$의 상에서 $1$, $\boldsymbol{\Gamma}'$의 상에서 $0$이므로 식을 얻는다.

(ii) 정칙 함수 계산의 (2)의 (i)을 쓴다. $\sigma$와 $\tau$의 함수의 곱은 $K$를 포함하는 열린집합에서 $\sigma \cap \tau$의 함수와 같고, $\sigma \cap \tau$는 분리된 조각이다. $\emptyset$의 함수는 $U_1 = \emptyset$, $U_2 = \mathbb{C}$에서 $0$이다. $\sigma$의 함수와 $K - \sigma$의 함수의 합은 $1$이다. (iii)은 정칙 함수 계산의 (2)의 (iii)이다.

**(2).** $P = P_\sigma$라 하자. (i) $P^2 = P$이므로 $E = \operatorname{Ker}(i_X - P)$이고, $E$와 $F$는 유계 작용소의 핵이어서 닫혀 있다. $P$가 $T$와 교환하므로 둘은 $T$-불변이다. $x = Px + (x - Px)$이고, $x = y + z$($y \in E$, $z \in F$)이면 $y = Px$이다. $E$와 $F$는 바나흐 공간이다.

(ii) $\lambda \in \mathbb{C} - \sigma$라 하자. $U_1' = U_1 - \{\lambda\}$도 $\sigma$를 포함하는 열린집합이다. $U_1'$에서 $(\lambda - z)^{-1}$이고 $U_2$에서 $0$인 정칙함수를 $k$라 하고 $R = k(T)$라 하자. $(\lambda - z)k(z)$는 $U_1' \cup U_2$에서 $\sigma$의 함수이므로 $(\lambda i_X - T)R = R(\lambda i_X - T) = P$이다. $R$는 $P$와 교환하므로 $E$를 $E$로 보내고, $E$ 위에서 $P$는 항등함수이므로 $R|_E$는 $\lambda i_E - T|_E$의 역이다. 따라서 $\operatorname{Sp}(T|_E) \subseteq \sigma$이다. $i_X - P = P_{K - \sigma}$의 상이 $F$이므로 같은 논증으로 $\operatorname{Sp}(T|_F) \subseteq K - \sigma$이다.

$\lambda$가 두 제한의 스펙트럼에 모두 들지 않으면 $E$와 $F$ 위에서의 역 $R_1$, $R_2$로 만든 $R_1P + R_2(i_X - P)$가 $\lambda i_X - T$의 역이므로 $\lambda \notin K$이다. 곧 $K \subseteq \operatorname{Sp}(T|_E) \cup \operatorname{Sp}(T|_F)$이고, 위의 두 포함 관계와 함께 등호가 나온다. $E = \{0_X\}$이면 $\operatorname{Sp}(T|_E) = \emptyset$이므로 $\sigma = \emptyset$이다. $\sigma = \emptyset$이면 $P = o$이므로 $E = \{0_X\}$이다.

(iii) $\sigma \ne \emptyset$이면 $E \ne \{0_X\}$이다. $\boldsymbol{\Gamma}$가 $U$ 안에서 $K$를 한 번 감으면 $\sigma$도 한 번 감는다. 그 상의 점 $\zeta$에서 $(\zeta i_X - T)^{-1}$은 $P$와 교환하므로 $E$를 $E$로 보내고, 그 제한은 $\zeta i_E - T|_E$의 역이다. $y \in E$마다 작용소를 $y$에서의 값으로 보내는 유계 작용소를 적분에 쓰면 $f(T)y = f(T|_E)y$이다.

**(3).** $E = \operatorname{Ran} P$, $F = \operatorname{Ker} P$라 하자. (2)에 의해 $N|_E$의 스펙트럼은 $\{0\}$이므로 [[spectral-radius-in-a-banach-algebra|바나흐 대수의 스펙트럼 반지름]]의 (5)의 (iv)에 의해 $\sqrt[n]{\lVert (N|_E)^n \rVert_{\mathrm{op}}}$은 $0$으로 수렴한다. $x \in E$이면 $\sqrt[n]{\lVert N^nx \rVert_X}$는 이것과 $\sqrt[n]{\lVert x \rVert_X}$의 곱 이하이고, 뒤의 수열은 유계이므로 $0$으로 수렴한다.

거꾸로 $\sqrt[n]{\lVert N^nx \rVert_X}$가 $0$으로 수렴한다고 하고 $z = x - Px \in F$라 하자. $N^nz = (i_X - P)N^nx$이므로 $\sqrt[n]{\lVert N^nz \rVert_X}$도 $0$으로 수렴한다. (2)에 의해 $N|_F$는 가역이다. $c = \lVert (N|_F)^{-1} \rVert_{\mathrm{op}}$라 하면 $\lVert z \rVert_X \le c^n\lVert N^nz \rVert_X$이다. 충분히 큰 $n$에서 $c\sqrt[n]{\lVert N^nz \rVert_X} \le \frac{1}{2}$이므로 $\lVert z \rVert_X \le 2^{-n}$이고, $z = 0_X$이다. 곧 $x = Px \in E$이다. $N^mx = 0_X$이면 $n \ge m$에서 $N^nx = 0_X$이므로 $x \in E$이다.

**(4).** $N^mP = o$이면 $\operatorname{Ran} P \subseteq \operatorname{Ker} N^m$이고, 거꾸로는 (3)이다. (2)에 의해 $\operatorname{Ran} P \ne \{0_X\}$이므로 $N^m$은 단사가 아니고, 따라서 $N$도 단사가 아니다. 곧 $\mu$는 고윳값이다. $E = \operatorname{Ran} P$의 차원이 유한하고 $d$라 하자. $N|_E$의 스펙트럼은 $\{0\}$이므로 $0$이 아닌 고윳값이 없고, 복소 선형사상의 조르당–슈발레 분해의 (3)의 (iii)과 (ii)에 의해 $N|_E$는 멱영사상이고 $E = G_0(N|_E) = \operatorname{Ker}(N|_E)^d$이다. 곧 $N^dP = o$이다. $X$의 차원이 $D$이면 작용소의 스펙트럼의 (1)에 의해 $\operatorname{Sp}(T)$는 고윳값 전체이고, 서로 다른 고윳값은 유한 개이므로 점마다 분리된 조각이다. $d \le D$이므로 $N^DP = o$이고 앞부분을 $m = D$로 쓴다.

**(5).** $E = \operatorname{Ran} P$는 $T$-불변인 닫힌 부분공간이므로 자기수반작용소의 (7)의 (iii)과 (3)에 의해 $N|_E$는 $E$ 위의 자기수반작용소이다. 그 스펙트럼은 $\{0\}$이므로 [[spectrum-of-a-self-adjoint-operator|자기수반작용소의 스펙트럼]]의 (4)에 의해 $N|_E = o$이다. (4)를 $m = 1$로 쓰면 $E = \operatorname{Ker} N$이고 $\mu$는 고윳값이다. $F = \operatorname{Ker} P$ 위에서 $N$은 전단사이고 $E$ 위에서 $N$은 $o$이므로 $F = \operatorname{Ran} N$이다. 자기수반작용소의 (7)의 (iv)에 의해 $F$의 모든 벡터는 $\operatorname{Ker} N = E$의 모든 벡터와 직교한다. 따라서 $x = Px + (x - Px)$는 $x$의 $E$와 $E^\perp$ 성분으로의 분해이고, $P$는 $E$로의 직교사영이다.
:::

## 예시와 반례

:::example[두 고윳값을 가진 행렬의 사영]
$\mathbb{C}^3$에서 $Te_1 = 2e_1$, $Te_2 = e_1 + 2e_2$, $Te_3 = e_1 + 5e_3$이라 합시다. 고윳값은 $2$와 $5$이고 $\{5\}$는 분리된 조각입니다. $P_{\{5\}}$는 $2$에서 값과 도함수가 $0$이고 $5$에서 값이 $1$인 다항식 $p(z) = \frac{1}{9}(z - 2)^2$에 $T$를 대입한 것과 같습니다. $(T - 2)e_3 = e_1 + 3e_3$이고 $(T - 2)^2e_3 = 3e_1 + 9e_3$이므로 $P_{\{5\}}e_3 = \frac{1}{3}e_1 + e_3$이고, $P_{\{5\}}e_1 = P_{\{5\}}e_2 = 0$입니다. $T(e_1 + 3e_3) = 5(e_1 + 3e_3)$으로 상이 고유공간인 것을 확인할 수 있습니다.
:::

:::counterexample[직교사영이 아닌 리스 사영]
앞의 $P_{\{5\}}$는 $e_3$을 $\frac{1}{3}e_1 + e_3$으로 보내므로 노름이 $1$보다 큽니다. 직교사영의 노름은 $1$ 이하입니다. (5)의 결론에는 자기수반이라는 가정이 필요합니다.
:::

:::counterexample[고립된 점이지만 고윳값이 아닌 경우]
$X = C([0, 1], \mathbb{C})$에서 $(Vf)(t) = \int_0^t f(s)\,ds$라 합시다. $\lVert V^n \rVert_{\mathrm{op}} \le \frac{1}{n!}$이므로 $\operatorname{Sp}(V) = \{0\}$이고 $P_{\{0\}} = i_X$입니다. 그러나 $Vf = 0$이면 미분하여 $f = 0$이므로 $0$은 고윳값이 아닙니다. (4)의 $N^mP = o$인 $m$은 없습니다.
:::

## 확인 질문

:::check[$\operatorname{Sp}(T)$가 연결이면 리스 사영으로 어떤 분해를 얻는가?]
분리된 조각은 $\operatorname{Sp}(T)$ 안에서 열린집합이면서 닫힌집합이므로 $\emptyset$과 $\operatorname{Sp}(T)$뿐입니다. 사영은 $o$와 $i_X$이고 새로운 분해는 없습니다. 불변 부분공간이 없다는 뜻은 아닙니다. 다른 방법으로 얻는 불변 부분공간은 있을 수 있습니다.
:::

:::check[$T$가 대각성분이 $1$, $1$, $3$인 대각행렬일 때 $P_{\{1\}}$은 무엇인가?]
대각성분이 $1$, $1$, $0$인 대각행렬입니다. 대각성분마다 $1$에서 $1$, $3$에서 $0$인 함수의 값을 넣은 것입니다. 자기수반이므로 고유공간으로의 직교사영입니다.
:::
