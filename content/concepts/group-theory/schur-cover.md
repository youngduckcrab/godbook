---
title: 슈어 덮개
title_en: "Schur Covers of Finite Groups"
aliases: [Schur cover, 표현군, representation group, covering group of a finite group, 사영 표현 올리기]
kind: theorem
field: group-theory
msc: ["20C25", "20J06", "20E22"]
level: undergrad
summary: 유한군의 유한 중심 확대는 핵의 지표마다 슈어 곱셈자의 원소를 하나씩 정하고, 사영 표현은 그 류가 이렇게 나올 때에만 큰 군의 표현으로 올라간다. 이 대응이 동형사상인 중심 확대를 슈어 덮개라 하고, 모든 유한군에 슈어 덮개가 있지만 가운데 군이 동형까지 보아도 하나가 아닐 수 있음을 증명한다.
requires: [group, g-module, extension-with-abelian-kernel, schur-multiplier, projective-representation, linear-characters, dual-group-of-finite-abelian-group, commutator-subgroup, factor-set-of-an-extension, induced-maps-in-group-cohomology, prime-number, dihedral-group, quaternion-group, groups-of-order-p-cubed, split-extension, linear-characters-and-commutator-subgroup, first-isomorphism-theorem, lagrange-theorem, fundamental-theorem-of-finite-abelian-groups, roots-of-unity, extension-from-a-factor-set, image-of-finite-set, schur-multiplier-with-two-generators, extensions-of-order-p-cubed]
proof: full
sources:
  - ref: hatui-singla-projective-representations
    loc: "1.1.3, 1.1.4 p.6; 3절, Definition 3.0.1, Remark 3.0.2, Lemma 3.0.3 p.12, Theorem 3.0.4 pp.12–13; 3.1절, Theorem 3.1.3 p.14, Theorem 3.1.4 와 그 증명 pp.14–15; 3.2절, Example 3.2.4 pp.16–17; 6.1절, Example 6.1.5 pp.25–26"
    checked: original
    note: "출처는 모든 사영 표현이 사영 동치까지 보아 올라가고 |G^*| = |G||H²(G, F^×)| 인 유한 중심 확대를 representation group 또는 Schur cover 라 정의한다. 이 항목은 Tra 가 동형사상인 것으로 정의하며, ℂ 위에서 두 정의가 같다는 것은 (1)과 개수에서 나온다. (1)은 Lemma 3.0.3 이고, (2)에서 (i)과 (ii)가 같다는 것은 1.1.4 의 완전열의 한 자리이다. (3)의 판정은 출처의 Theorem 3.0.4 에 해당한다. (4)의 구성은 Theorem 3.1.4 와 같이 H² 를 순환군의 직곱으로 나누어 인자계를 성분마다 적는 것이다. Theorem 3.1.3 은 같은 존재를 Z² 안에서 B² 의 여부분군을 잡아 보인다. (5)에서 D₄ 가 ℤ/2ℤ × ℤ/2ℤ 의 덮개라는 것은 출처의 Example 6.1.5 에 있다. 출처는 그 군을 위수를 써서 D₈ 로 적는다. ℤ/pℤ 위의 하이젠베르크 군이 ℤ/pℤ × ℤ/pℤ 의 덮개라는 것은 Example 3.2.4 에 있다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 유한 [[group|군]]이고 $A$가 덧셈 표기로 쓰는 유한 아벨군이며 자명한 [[g-module|G-가군]]이라 하자. $(E, j, \pi)$가 $G$의 $A$에 의한 [[extension-with-abelian-kernel|중심 확대]]라 하자. $E$는 유한군이고 단면을 갖는다. $H^2(G, \mathbb{C}^{\times})$와 그 곱 표기는 [[schur-multiplier|슈어 곱셈자]], 사영 표현 $(V, \rho)$와 $f_\rho$는 [[projective-representation|사영 표현]], 1차원 지표는 [[linear-characters|1차원 지표]], 지표군 $\widehat{A}$는 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 것이고, $\langle \operatorname{Comm}(E) \rangle$는 [[commutator-subgroup|교환자 부분군]]이다. $\widehat{A}$의 원소는 $\chi(a + b) = \chi(a)\chi(b)$인 함수 $\chi : A \to \mathbb{C}^{\times}$이다.

**확대가 정하는 준동형.** $s$가 $(E, j, \pi)$의 단면이고 $f_s$가 그 [[factor-set-of-an-extension|인자계]]일 때
$$
\begin{aligned}
&\operatorname{Tra}_E : \widehat{A} \to H^2(G, \mathbb{C}^{\times}), \\
&\operatorname{Tra}_E(\chi) = \chi_*[E] = [\chi \circ f_s]
\end{aligned}
$$
로 정한다(영어로 transgression map이라 한다). $\chi_*$는 [[induced-maps-in-group-cohomology|유도 사상]]의 (5)의 것이므로 이 값은 단면 $s$를 어떻게 잡아도 같다.

**슈어 덮개.** $\operatorname{Tra}_E$가 동형사상이면 중심 확대 $(E, j, \pi)$를 $G$의 **슈어 덮개**(Schur cover)라 하고, 군 $E$도 $G$의 슈어 덮개라 부른다.

**올리기.** $(V, \rho)$가 $G$의 사영 표현이라 하자. $E$의 표현 $(V, \Gamma)$가 있어 모든 $x \in E$에서 $\Gamma(x)$가 $\rho(\pi(x))$의 $0$이 아닌 스칼라배이면 $(V, \rho)$가 **$E$의 표현으로 올라간다**고 한다.

다음이 성립한다.

1. (올라갈 조건) $\operatorname{Tra}_E$는 군 준동형이다. $G$의 사영 표현 $(V, \rho)$가 $E$의 표현으로 올라가는 것은 정확히 $[f_\rho] \in \operatorname{Tra}_E(\widehat{A})$일 때이다.
2. (핵) $\chi \in \widehat{A}$에 대하여 다음은 동치이다.
   - (i) $\operatorname{Tra}_E(\chi) = 1$이다.
   - (ii) $\lambda \circ j = \chi$인 $E$의 1차원 지표 $\lambda$가 있다.
   - (iii) $j(a) \in \langle \operatorname{Comm}(E) \rangle$인 모든 $a \in A$에서 $\chi(a) = 1$이다.

   따라서 $\operatorname{Tra}_E$가 단사인 것은 정확히 $j(A) \subseteq \langle \operatorname{Comm}(E) \rangle$일 때이다.
3. (슈어 덮개의 성질) $(E, j, \pi)$가 $G$의 슈어 덮개인 것은 정확히 $j(A) \subseteq \langle \operatorname{Comm}(E) \rangle$이고 $|A| = |H^2(G, \mathbb{C}^{\times})|$일 때이다. 이때 $|E| = |G| \cdot |H^2(G, \mathbb{C}^{\times})|$이고, $G$의 모든 사영 표현은 $E$의 표현으로 올라간다.
4. (존재) 모든 유한군 $G$에는 슈어 덮개가 있다. $A \cong H^2(G, \mathbb{C}^{\times})$인 것으로 잡을 수 있다.
5. (하나가 아니다) $p$가 [[prime-number|소수]]이고 $G = \mathbb{Z}_p \times \mathbb{Z}_p$, $A = \mathbb{Z}_p$이면, $(E, j, \pi)$가 $G$의 슈어 덮개인 것은 정확히 $E$가 아벨군이 아닐 때이다. 따라서 [[dihedral-group|이면체군]] $D_4$와 [[quaternion-group|사원수군]] $Q_8$은 모두 $\mathbb{Z}_2 \times \mathbb{Z}_2$의 슈어 덮개이고, $p$가 홀수이면 [[groups-of-order-p-cubed|위수 p³인 군]]의 두 군 $\operatorname{UT}_3(\mathbb{Z}_p)$와 $\mathbb{Z}_{p^2} \rtimes_{1+p} \mathbb{Z}_p$는 모두 $\mathbb{Z}_p \times \mathbb{Z}_p$의 슈어 덮개이다. 같은 군의 두 슈어 덮개가 군으로서 동형이 아닐 수 있다.
:::

:::english
Let $G$ be a finite group and let $A$ be a finite abelian group, written additively and regarded as a trivial $G$-module. Let $(E, j, \pi)$ be a central extension of $G$ by $A$. Then $E$ is finite and the extension has a section. The group $H^2(G, \mathbb{C}^{\times})$ in multiplicative notation, projective representations $(V, \rho)$ with $f_\rho$, one-dimensional characters, the character group $\widehat{A}$ and the commutator subgroup $\langle \operatorname{Comm}(E) \rangle$ are those of the corresponding entries. The elements of $\widehat{A}$ are the functions $\chi : A \to \mathbb{C}^{\times}$ with $\chi(a + b) = \chi(a)\chi(b)$.

**The homomorphism determined by an extension.** For a section $s$ of $(E, j, \pi)$ with factor set $f_s$, put
$$
\begin{aligned}
&\operatorname{Tra}_E : \widehat{A} \to H^2(G, \mathbb{C}^{\times}), \\
&\operatorname{Tra}_E(\chi) = \chi_*[E] = [\chi \circ f_s].
\end{aligned}
$$
This is called the **transgression map**. Since $\chi_*$ is the map induced by a homomorphism of coefficients, the value does not depend on the section $s$.

**Schur covers.** If $\operatorname{Tra}_E$ is an isomorphism, the central extension $(E, j, \pi)$ is called a **Schur cover** of $G$, and the group $E$ is also called a Schur cover of $G$.

**Lifting.** Let $(V, \rho)$ be a projective representation of $G$. If there is a representation $(V, \Gamma)$ of $E$ such that $\Gamma(x)$ is a nonzero scalar multiple of $\rho(\pi(x))$ for every $x \in E$, we say that $(V, \rho)$ **lifts to a representation of $E$**.

The following hold.

1. (When it lifts) $\operatorname{Tra}_E$ is a homomorphism of groups. A projective representation $(V, \rho)$ of $G$ lifts to a representation of $E$ exactly when $[f_\rho] \in \operatorname{Tra}_E(\widehat{A})$.
2. (Kernel) For $\chi \in \widehat{A}$ the following are equivalent.
   - (i) $\operatorname{Tra}_E(\chi) = 1$.
   - (ii) There is a one-dimensional character $\lambda$ of $E$ with $\lambda \circ j = \chi$.
   - (iii) $\chi(a) = 1$ for every $a \in A$ with $j(a) \in \langle \operatorname{Comm}(E) \rangle$.

   Hence $\operatorname{Tra}_E$ is injective exactly when $j(A) \subseteq \langle \operatorname{Comm}(E) \rangle$.
3. (Properties of Schur covers) $(E, j, \pi)$ is a Schur cover of $G$ exactly when $j(A) \subseteq \langle \operatorname{Comm}(E) \rangle$ and $|A| = |H^2(G, \mathbb{C}^{\times})|$. In that case $|E| = |G| \cdot |H^2(G, \mathbb{C}^{\times})|$, and every projective representation of $G$ lifts to a representation of $E$.
4. (Existence) Every finite group $G$ has a Schur cover. It can be chosen with $A \cong H^2(G, \mathbb{C}^{\times})$.
5. (Not unique) If $p$ is a prime, $G = \mathbb{Z}_p \times \mathbb{Z}_p$ and $A = \mathbb{Z}_p$, then $(E, j, \pi)$ is a Schur cover of $G$ exactly when $E$ is not abelian. Hence the dihedral group $D_4$ and the quaternion group $Q_8$ are both Schur covers of $\mathbb{Z}_2 \times \mathbb{Z}_2$, and for odd $p$ the two groups $\operatorname{UT}_3(\mathbb{Z}_p)$ and $\mathbb{Z}_{p^2} \rtimes_{1+p} \mathbb{Z}_p$ of the entry on groups of order $p^3$ are both Schur covers of $\mathbb{Z}_p \times \mathbb{Z}_p$. Two Schur covers of the same group need not be isomorphic as groups.
:::

## 직관

$G$의 사영 표현을 보통의 표현으로 고칠 수 없을 때, $G$ 대신 조금 더 큰 군을 쓰면 표현이 될 수 있습니다. 사영 표현의 곱에 끼어드는 수를 새 원소로 삼아 군에 넣어 버리는 것입니다. $\mathbb{Z}_2 \times \mathbb{Z}_2$의 두 생성원을 서로 반교환하는 행렬 $X$, $Y$로 보내면 $-1$이 끼어듭니다. $-1$을 원소로 넣은 여덟 행렬 $\pm I_2$, $\pm X$, $\pm Y$, $\pm XY$는 군이고, 이 군에서는 어긋남이 없습니다.

중심 확대 $E$ 하나가 어떤 사영 표현을 올릴 수 있는지는 $E$의 핵 $A$의 지표가 정합니다. $E$의 표현에서 $A$의 원소가 스칼라로 가면 그 스칼라가 지표 $\chi$이고, 단면을 거쳐 $G$로 내려온 사영 표현의 코사이클은 $\chi \circ f_s$입니다. 그래서 $\operatorname{Tra}_E$의 상이 $E$가 다룰 수 있는 류의 목록입니다.

모든 류를 다루려면 $\operatorname{Tra}_E$가 전사여야 하고, 그러려면 $A$의 원소가 적어도 $|H^2(G, \mathbb{C}^{\times})|$개 있어야 합니다. 그 최소를 이루는 것이 슈어 덮개입니다. (2)는 낭비가 없다는 조건을 군의 말로 옮긴 것입니다. 핵이 교환자 부분군 안에 들어 있으면 핵의 지표는 하나도 버려지지 않습니다.

## 증명

:::idea
(1)은 $\Gamma(j(a)s(x)) = \chi(a)\rho(x)$라는 식으로 두 방향을 모두 얻는다. (4)는 슈어 곱셈자를 순환군의 직곱으로 나누고, 생성원마다 위수만큼의 $1$의 거듭제곱근을 값으로 갖는 코사이클을 잡아 한 줄로 묶는다.
:::

:::hint
(2)에서 (iii)이면 (ii)임을 보일 때, $\chi$를 유한 아벨군 $E/\langle \operatorname{Comm}(E) \rangle$의 부분군의 지표로 옮긴 다음 전체로 넓힌다. 넓힐 수 있다는 것은 지표의 개수를 세어 얻는다.
:::

:::hint
(4)에서 $A$의 좌표를 읽는 지표들의 $\operatorname{Tra}_E$의 값이 바로 처음에 잡은 류들이다. 전사이고 개수가 같으면 전단사이다.
:::

:::proof
$|E| = |A| \cdot |G|$이고([[split-extension|군의 짧은 완전열과 갈라짐]]의 (1)), $G$가 유한군이므로 단면이 있다. $E$의 원소는 $j(a)s(x)$ 꼴로 하나씩 적히고, 확대의 인자계의 (2)에 의해
$$
\begin{aligned}
&\bigl(j(a)s(x)\bigr)\bigl(j(b)s(y)\bigr) \\
&\quad = j(a + b + f_s(x, y))s(xy)
\end{aligned}
$$
이다. 유한 아벨군의 지표군의 (2)에 의해 $|\widehat{A}| = |A|$이다.

**(1)** $(\chi\chi') \circ f_s = (\chi \circ f_s)(\chi' \circ f_s)$이므로 $\operatorname{Tra}_E$는 준동형이다.

$[f_\rho] = \operatorname{Tra}_E(\chi)$라 하자. 사영 표현의 (2)에 의해 $\rho'(x) = h(x)\rho(x)$의 코사이클이 $\chi \circ f_s$인 $h : G \to \mathbb{C}^{\times}$가 있다. $\Gamma(j(a)s(x)) = \chi(a)\rho'(x)$로 정하자. 위의 곱의 식에 의해
$$
\begin{aligned}
&\Gamma(j(a)s(x))\Gamma(j(b)s(y)) \\
&\quad = \chi(a)\chi(b)\chi(f_s(x, y))\,\rho'(xy) \\
&\quad = \Gamma\bigl(j(a)s(x)j(b)s(y)\bigr)
\end{aligned}
$$
이므로 $(V, \Gamma)$는 $E$의 표현이고, $\Gamma(j(a)s(x))$는 $\rho(x) = \rho(\pi(j(a)s(x)))$의 $0$이 아닌 스칼라배이다.

거꾸로 $(V, \rho)$가 $E$의 표현 $(V, \Gamma)$로 올라간다고 하자. $a \in A$이면 $\Gamma(j(a))$는 $\rho(e)$의, 따라서 사영 표현의 (1)에 의해 $i_V$의 $0$이 아닌 스칼라배이다. $\Gamma(j(a)) = \chi(a)\,i_V$로 두면 $V \ne \{0_V\}$이므로 $\chi(a) \in \mathbb{C}^{\times}$는 하나로 정해지고, $\Gamma \circ j$가 준동형이므로 $\chi \in \widehat{A}$이다. $\sigma = \Gamma \circ s$라 하면 $\sigma(x) = h(x)\rho(x)$인 $h : G \to \mathbb{C}^{\times}$가 있고
$$
\begin{aligned}
\sigma(x)\sigma(y) &= \Gamma\bigl(j(f_s(x, y))s(xy)\bigr) \\
&= \chi(f_s(x, y))\,\sigma(xy)
\end{aligned}
$$
이다. 곧 $\sigma$는 코사이클이 $\chi \circ f_s$인 사영 표현이고, 사영 표현의 (2)에 의해 $[f_\rho] = [\chi \circ f_s] = \operatorname{Tra}_E(\chi)$이다.

**(2)** (i)이면 (ii)이다. $\chi \circ f_s = d^1h$인 $h : G \to \mathbb{C}^{\times}$가 있다. 곧 $h(x)h(y) = \chi(f_s(x, y))h(xy)$이다. $\lambda(j(a)s(x)) = \chi(a)h(x)$로 정하면 위의 곱의 식에 의해
$$
\begin{aligned}
&\lambda(j(a)s(x))\,\lambda(j(b)s(y)) \\
&\quad = \chi(a + b)\,h(x)h(y) \\
&\quad = \chi(a + b + f_s(x, y))\,h(xy)
\end{aligned}
$$
이므로 $\lambda$는 준동형이다. $h(e)h(e) = \chi(f_s(e, e))h(e)$에서 $h(e) = \chi(f_s(e, e))$이고, $s(e) = j(f_s(e, e))$이므로 $j(a) = j(a - f_s(e, e))s(e)$이다. 따라서 $\lambda(j(a)) = \chi(a - f_s(e, e))h(e) = \chi(a)$이다.

(ii)이면 (i)이다. $h = \lambda \circ s$로 두면 $h(x)h(y) = \lambda(j(f_s(x, y)))\lambda(s(xy)) = \chi(f_s(x, y))h(xy)$이므로 $\chi \circ f_s = d^1h$이다.

(ii)이면 (iii)이다. [[linear-characters-and-commutator-subgroup|1차원 지표와 교환자 부분군]]의 (1)에 의해 $\lambda$는 $\langle \operatorname{Comm}(E) \rangle$ 위에서 $1$이다.

(iii)이면 (ii)이다. $\bar{E} = E/\langle \operatorname{Comm}(E) \rangle$이라 하고 $q : E \to \bar{E}$를 표준 준동형이라 하자. $\bar{E}$는 유한 아벨군이고(교환자 부분군의 (3)), $B = q(j(A))$는 그 부분군이다. $q \circ j$의 핵 $K$는 $j(a) \in \langle \operatorname{Comm}(E) \rangle$인 $a$ 전체이고, (iii)에 의해 $\chi$는 $K$ 위에서 $1$이다. 따라서 $q(j(a)) = q(j(a'))$이면 $a - a' \in K$이고 $\chi(a) = \chi(a')$이므로, $\chi'(q(j(a))) = \chi(a)$인 함수 $\chi' : B \to \mathbb{C}^{\times}$가 있고 이것은 준동형이다.

$\bar{E}$의 지표를 $B$로 제한하는 것은 준동형 $R : \widehat{\bar{E}} \to \widehat{B}$이다. $\operatorname{Ker} R$는 $B$ 위에서 $1$인 $\bar{E}$의 1차원 지표 전체이고, 1차원 지표와 교환자 부분군의 (2)의 (iii)에 의해 그 개수는 $\bar{E}/B$의 1차원 지표의 개수, 곧(유한 아벨군의 지표군의 (2)) $|\bar{E}/B| = |\bar{E}|/|B|$이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (1)과 [[lagrange-theorem|라그랑주 정리]]에 의해 $R$의 상의 원소는 $|\bar{E}|$를 이 수로 나눈 $|B|$개이고, 이것은 $|\widehat{B}|$와 같다. 따라서 $R$는 전사이고 $R(\mu) = \chi'$인 $\mu \in \widehat{\bar{E}}$가 있다. $\lambda = \mu \circ q$는 $E$의 1차원 지표이고 $\lambda(j(a)) = \chi'(q(j(a))) = \chi(a)$이다.

마지막 문장을 보인다. $j(A) \subseteq \langle \operatorname{Comm}(E) \rangle$이면 (iii)에 의해 $\operatorname{Tra}_E(\chi) = 1$인 $\chi$는 값이 $1$뿐인 지표 하나이다. $j(A) \not\subseteq \langle \operatorname{Comm}(E) \rangle$이면 $K \ne A$이고 $|A/K| \ge 2$이므로 $A/K$의 1차원 지표도 둘 이상이다. 그 가운데 값이 $1$뿐이 아닌 것을 표준 준동형 $A \to A/K$와 이어서 얻은 $\chi$는 값이 $1$뿐이 아니고 (iii)을 만족하므로, $\operatorname{Tra}_E$는 단사가 아니다.

**(3)** $H^2(G, \mathbb{C}^{\times})$는 슈어 곱셈자의 (3)에 의해 유한군이다. $\operatorname{Tra}_E$가 동형사상이면 (2)에 의해 $j(A) \subseteq \langle \operatorname{Comm}(E) \rangle$이고 $|A| = |\widehat{A}| = |H^2(G, \mathbb{C}^{\times})|$이다. 거꾸로 두 조건이 성립하면 $\operatorname{Tra}_E$는 원소의 개수가 같은 두 유한군 사이의 단사인 준동형이므로 동형사상이다. 이때 $\operatorname{Tra}_E$가 전사이므로 (1)에 의해 $G$의 모든 사영 표현이 올라간다. $|E|$의 식은 $|E| = |A| \cdot |G|$에서 나온다.

**(4)** $H = H^2(G, \mathbb{C}^{\times})$라 하자. [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]의 (1)에 의해 자연수 $d_1, \dots, d_t$($t \ge 0$)와, 덧셈 표기로 쓴 군 $A = \prod_{i=1}^{t} \mathbb{Z}_{d_i}$에서 $H$로의 동형사상 $\psi$가 있다. $i$번째 성분이 $[1]$이고 나머지 성분이 $[0]$인 원소의 $\psi$의 값을 $\xi_i$라 하자. $\xi_i^{d_i} = 1$이고, $H$의 모든 원소는 $\xi_1, \dots, \xi_t$의 거듭제곱의 곱이다. 슈어 곱셈자의 (2)에 의해 각 $i$에 대하여 $\xi_i = [f_i]$이고 값이 모두 $\mu_{d_i}$에 속하는 정규화된 2-코사이클 $f_i$가 있고, $i$가 유한 개이므로 이런 $f_1, \dots, f_t$를 한꺼번에 잡을 수 있다.

[[roots-of-unity|1 의 거듭제곱근]]의 (3)에 의해 $\theta_i([l]) = \omega_{d_i}^l$인 동형사상 $\theta_i : \mathbb{Z}_{d_i} \to \mu_{d_i}$가 있다. $F(x, y) \in A$를 $i$번째 성분이 $\theta_i^{-1}(f_i(x, y))$인 원소로 정하자. $\theta_i^{-1}$이 준동형이므로 $F$의 각 성분은 정규화된 2-코사이클이고, 따라서 $F : G \times G \to A$도 자명한 $G$-가군 $A$의 정규화된 2-코사이클이다. [[extension-from-a-factor-set|인자계로 만든 확대]]의 (3)에 의해 $E = E(F)$는 $G$의 $A$에 의한 중심 확대를 주고 단면 $s_F$의 인자계는 $F$이다.

$\chi_i(a) = \theta_i(a(i))$로 정하면 $\chi_i \in \widehat{A}$이고 $\chi_i \circ F = f_i$이므로 $\operatorname{Tra}_E(\chi_i) = \xi_i$이다. 준동형 $\operatorname{Tra}_E$의 상이 $\xi_1, \dots, \xi_t$를 모두 가지므로 $\operatorname{Tra}_E$는 전사이다. $|\widehat{A}| = |A| = |H|$이므로 [[image-of-finite-set|유한집합의 상]]의 2에 의해 $\operatorname{Tra}_E$는 단사이고, 동형사상이다. $\psi$에 의해 $A \cong H$이다.

**(5)** [[schur-multiplier-with-two-generators|ℤ_m × ℤ_n 의 슈어 곱셈자]]의 (1)에 의해 $|H^2(G, \mathbb{C}^{\times})| = p = |A|$이다. $E$가 아벨군이 아니면 [[extensions-of-order-p-cubed|ℤ_p × ℤ_p 의 ℤ_p 에 의한 중심 확대]]의 (3)에 의해 $j(A) = \langle \operatorname{Comm}(E) \rangle$이므로 (3)에 의해 슈어 덮개이다. $E$가 아벨군이면 $\langle \operatorname{Comm}(E) \rangle = \{e\}$이고 $j(A) \ne \{e\}$이므로 슈어 덮개가 아니다. 같은 항목의 (4)와 (5)에 의해 적은 네 군은 이런 $E$로 나타나고 아벨군이 아니다. 위수 p³인 군의 (4)에 의해 $D_4 \not\cong Q_8$이고 $\operatorname{UT}_3(\mathbb{Z}_p) \not\cong \mathbb{Z}_{p^2} \rtimes_{1+p} \mathbb{Z}_p$이다.
:::

## 예시와 반례

:::example[행렬 여덟 개로 만든 두 덮개]
$2 \times 2$ 행렬
$$
X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad
Y = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
$$
은 $X^2 = Y^2 = I_2$, $XY = -YX$입니다. $\{\pm I_2, \pm X, \pm Y, \pm XY\}$는 원소가 $8$개인 아벨군이 아닌 군입니다. $X$와 $Y$의 제곱이 $I_2$이고 $\pm I_2$ 밖에 있으므로 이 군은 $D_4$와 동형입니다. 이번에는 $X$, $Y$를 $iX$, $iY$로 바꾸어 봅시다. $(iX)^2 = (iY)^2 = -I_2$이고 $(iX)(iY) = -XY$이며 $(XY)^2 = -I_2$입니다. $\{\pm I_2, \pm iX, \pm iY, \pm XY\}$도 군이고, $\pm I_2$ 밖의 여섯 원소의 제곱이 모두 $-I_2$이므로 $Q_8$과 동형입니다. 두 군 모두 $\{\pm I_2\}$로 나누면 $\mathbb{Z}_2 \times \mathbb{Z}_2$와 동형입니다. 사영 표현은 사영 동치까지 보아 하나인데 스칼라를 고르는 방법에 따라 다른 덮개가 나왔습니다.
:::

:::example[순환군의 덮개]
$G$가 유한 순환군이면 $H^2(G, \mathbb{C}^{\times}) = \{1\}$이므로 슈어 덮개는 $|A| = 1$인 것이고 $E \cong G$입니다. $\mathbb{Z}_m \times \mathbb{Z}_n$에서 $\gcd(m, n) = 1$인 경우도 순환군이므로 그렇습니다.
:::

:::counterexample[모든 사영 표현이 올라가지만 덮개가 아닌 확대]
$j([l]) = [2l]$, $\pi([l]) = [l]$로 정한 $\mathbb{Z}_2$의 $\mathbb{Z}_2$에 의한 중심 확대 $\mathbb{Z}_4$를 봅시다. $H^2(\mathbb{Z}_2, \mathbb{C}^{\times}) = \{1\}$이므로 $\operatorname{Tra}$는 전사이고 $\mathbb{Z}_2$의 모든 사영 표현이 $\mathbb{Z}_4$의 표현으로 올라갑니다. 그러나 $\operatorname{Tra}$가 단사가 아니므로 슈어 덮개는 아닙니다. $\mathbb{Z}_4$의 교환자 부분군은 $\{[0]\}$이고 핵을 담지 않습니다.
:::

:::counterexample[갈라지는 중심 확대]
$E = A \times G$이고 $j(a) = (a, e)$, $\pi(a, x) = x$이면 $s(x) = (0, x)$의 인자계가 $0$이므로 $\operatorname{Tra}_E$의 값은 모두 $1$입니다. $A$를 아무리 크게 잡아도 $E$의 표현으로 올라가는 사영 표현은 스칼라를 고쳐 $G$의 표현이 되는 것뿐입니다. 덮개가 되려면 핵이 크기만 해서는 안 됩니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_3 \times \mathbb{Z}_3$의 슈어 덮개의 원소는 몇 개인가?]
$27$개입니다. $H^2(\mathbb{Z}_3 \times \mathbb{Z}_3, \mathbb{C}^{\times})$의 원소가 $3$개이므로 (3)에 의해 $9 \cdot 3 = 27$입니다.
:::

:::check[$G$의 슈어 덮개 $E$가 아벨군이면 $G$의 슈어 곱셈자는?]
원소가 하나입니다. $E$가 아벨군이면 $\langle \operatorname{Comm}(E) \rangle = \{e\}$이므로 (3)에 의해 $j(A) = \{e\}$이고, $|H^2(G, \mathbb{C}^{\times})| = |A| = 1$입니다.
:::
