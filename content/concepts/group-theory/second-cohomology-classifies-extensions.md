---
title: 2차 코호몰로지와 확대의 분류
title_en: "Second Cohomology Classifies Extensions"
aliases: [확대의 분류 정리, H²와 군의 확대, classification of extensions by H², second cohomology and group extensions]
kind: theorem
field: group-theory
msc: ["20J06", "20E22"]
level: undergrad
summary: 단면을 갖는 두 확대가 동치인 것은 정확히 2차 코호몰로지 군에서 류가 같을 때이고, 2차 코호몰로지 군의 모든 원소가 어떤 확대의 류이다. 류가 0 인 확대는 갈라지는 확대, 곧 반직곱과 동치인 확대이다.
requires: [group, g-module, extension-with-abelian-kernel, factor-set-of-an-extension, extension-from-a-factor-set, split-extension, low-degree-cocycles, extensions-of-modules, group-order-annihilates-cohomology, recognizing-dihedral-group]
proof: full
sources:
  - ref: mathlib4-group-cohomology
    loc: "GroupTheory/GroupExtension/Defs.lean:42–52 (머리말의 할 일 목록); RepresentationTheory/Homological/GroupCohomology/LowDegree.lean:48–51 (머리말의 할 일 목록)"
    checked: original
    note: "Defs.lean 의 머리말은 핵이 아벨군일 때 확대의 동치류와 groupCohomology.H2 사이에 전단사가 있다는 것을 앞으로 할 일(TODO)로 적고, LowDegree.lean 의 머리말은 H2 와 군의 확대의 관계를 할 일로만 적는다. (1)과 (2)가 앞의 진술에 해당한다."
  - ref: mathlib4-group-cohomology
    loc: "GroupTheory/GroupExtension/Basic.lean:150–174 (semidirectProductToGroupExtensionEquiv)"
    checked: original
    note: "갈라짐이 주어진 확대가 반직곱의 확대와 동치라는 것이다. (3)의 (ii)와 (iii)의 관계이다."
  - ref: hatui-singla-projective-representations
    loc: "3.1절, Theorem 3.1.3 의 증명 p.14, Theorem 3.1.4 의 증명 p.15"
    checked: original
    note: "코사이클에 대응하는 중심 확대를 쓰는 곳이다. (2)에서 작용이 자명한 경우이다."
  - ref: chen-brauer-group-of-rational-numbers
    loc: "4.1절, Theorem 4.1.10 p.22"
    checked: original
    note: "출처는 두 factor set 으로 만든 crossed product 가 동형인 것이 두 factor set 이 coboundary 만큼 다를 때임을 보인다. 군의 확대가 아니라 대수에 대한 진술이고, (1)과 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$Q$가 [[group|군]]이고 $A$가 [[g-module|Q-가군]]이라 하자. $Q$-가군 $A$에 의한 확대, 단면을 갖는 확대, 확대의 동치와 $A \rtimes Q$는 [[extension-with-abelian-kernel|아벨군을 핵으로 갖는 확대]]의 것이고, 확대의 류 $[E] \in H^2(Q, A)$는 [[factor-set-of-an-extension|확대의 인자계]]의 (4)의 것이며, $E(f)$는 [[extension-from-a-factor-set|인자계로 만든 확대]]의 것이다. 갈라짐은 [[split-extension|군의 짧은 완전열과 갈라짐]]의 것이다. $Q$가 유한군이면 모든 확대가 단면을 갖는다. 다음이 성립한다. 아래에서 확대는 모두 $Q$의 $Q$-가군 $A$에 의한 확대이다.

1. (같은 류) 단면을 갖는 두 확대 $(E, j, \pi)$, $(E', j', \pi')$이 동치인 것은 정확히 $H^2(Q, A)$에서 $[E] = [E']$일 때이다.
2. (모든 류) 각 $\xi \in H^2(Q, A)$에 대하여 $\xi = [f]$인 정규화된 2-코사이클 $f$가 있고, 단면을 갖는 확대 $(E(f), j_f, \pi_f)$의 류는 $\xi$이다.
3. (류가 $0$인 확대) 단면을 갖는 확대 $(E, j, \pi)$에 대하여 다음은 동치이다.
   - (i) $[E] = 0$이다.
   - (ii) $(E, j, \pi)$가 갈라진다.
   - (iii) $(E, j, \pi)$가 $(A \rtimes Q, \iota_1, p_2)$와 동치이다.
4. (모두 갈라질 조건) 단면을 갖는 모든 확대가 갈라지는 것은 정확히 $H^2(Q, A) = \{0\}$일 때이다.
5. (유한한 경우) $H^2(Q, A)$가 유한군이고 $r = |H^2(Q, A)|$이라 하자. 그러면 단면을 갖는 $r$개의 확대가 있어, 단면을 갖는 모든 확대는 그 가운데 정확히 하나와 동치이다.
:::

:::english
Let $Q$ be a group and let $A$ be a $Q$-module. Extensions by the $Q$-module $A$, extensions having a section, equivalence of extensions and $A \rtimes Q$ are those of the entry on extensions with abelian kernel; the class $[E] \in H^2(Q, A)$ of an extension is that of (4) of the entry on factor sets; $E(f)$ is that of the entry on the extension built from a factor set. Splittings are those of the entry on split extensions. If $Q$ is finite, every extension has a section. The following hold, where all extensions are extensions of $Q$ by the $Q$-module $A$.

1. (Equal classes) Two extensions $(E, j, \pi)$, $(E', j', \pi')$ having sections are equivalent exactly when $[E] = [E']$ in $H^2(Q, A)$.
2. (All classes) For each $\xi \in H^2(Q, A)$ there is a normalized 2-cocycle $f$ with $\xi = [f]$, and the extension $(E(f), j_f, \pi_f)$, which has a section, has class $\xi$.
3. (Extensions with class $0$) For an extension $(E, j, \pi)$ having a section, the following are equivalent.
   - (i) $[E] = 0$.
   - (ii) $(E, j, \pi)$ splits.
   - (iii) $(E, j, \pi)$ is equivalent to $(A \rtimes Q, \iota_1, p_2)$.
4. (When everything splits) Every extension having a section splits exactly when $H^2(Q, A) = \{0\}$.
5. (The finite case) Suppose $H^2(Q, A)$ is finite and let $r = |H^2(Q, A)|$. Then there are $r$ extensions having sections such that every extension having a section is equivalent to exactly one of them.
:::

## 직관

"$A$와 $Q$로 만들 수 있는 군은 무엇인가"라는 물음에 대한 답입니다. 물음을 조금 고쳐서 $Q$의 $A$ 위의 작용까지 정해 두고 확대를 동치인 것끼리 묶으면, 묶음은 아벨군 $H^2(Q, A)$의 원소와 하나씩 짝을 이룹니다. (1)은 서로 다른 묶음이 다른 류를 갖는다는 것이고 (2)는 빠지는 류가 없다는 것입니다. 류 $0$의 자리에는 반직곱이 있습니다. 가군에서 [[extensions-of-modules|가군의 확대]]를 가려낸 정리와 꼴이 같습니다.

이 정리는 무한히 많은 확대를 한꺼번에 다루지 않습니다. 확대 하나마다 류를 하나 정하고, 두 확대를 비교하거나 류 하나에서 확대 하나를 만들 뿐입니다. 그래서 확대 전체의 모임을 집합으로 만들 필요가 없습니다.

## 증명

:::idea
두 확대의 류가 같으면 단면을 고쳐 인자계까지 같게 만들 수 있다. 인자계가 같은 두 확대는 모두 같은 $E(f)$와 동치이다.
:::

:::hint
확대의 인자계의 (4)에 의해, 류가 $[E]$인 2-코사이클은 모두 어떤 단면의 인자계이다. 정규화된 것을 하나 잡는다.
:::

:::proof
$Q$가 유한군이면 모든 확대가 단면을 갖는다는 것은 아벨군을 핵으로 갖는 확대의 (4)의 (i)이다.

**(1)** $\theta : E \to E'$이 동치라 하자. $s$가 $(E, j, \pi)$의 단면이면 아벨군을 핵으로 갖는 확대의 (3)의 (iii)에 의해 $\theta \circ s$는 $(E', j', \pi')$의 단면이고
$$
\begin{aligned}
&\theta(s(x))\theta(s(y)) \\
&\quad = \theta\bigl(j(f_s(x, y))s(xy)\bigr) \\
&\quad = j'(f_s(x, y))\,\theta(s(xy))
\end{aligned}
$$
이다. 따라서 $\theta \circ s$의 인자계는 $f_s$이고 $[E'] = [f_s] = [E]$이다.

거꾸로 $[E] = [E']$이라 하자. 아벨군을 핵으로 갖는 확대의 (4)의 (i)에 의해 $(E, j, \pi)$에 $s(e) = e$인 단면 $s$가 있다. $f = f_s$로 두면 확대의 인자계의 (5)의 (ii)에 의해 $f$는 정규화되어 있다. $[f] = [E']$이므로 확대의 인자계의 (4)에 의해 $f$는 $(E', j', \pi')$의 어떤 단면 $s'$의 인자계이고, 같은 (5)의 (ii)에 의해 $s'(e) = e$이다. 인자계로 만든 확대의 (5)에 의해 $(E(f), j_f, \pi_f)$는 $(E, j, \pi)$와 동치이고 $(E', j', \pi')$과도 동치이다. 아벨군을 핵으로 갖는 확대의 (3)의 (i)에 의해 $(E, j, \pi)$와 $(E', j', \pi')$은 동치이다.

**(2)** [[low-degree-cocycles|낮은 차수의 코사이클]]의 (3)의 (ii)에 의해 $\xi = [f]$인 정규화된 $f$가 있다. 인자계로 만든 확대의 (3)에 의해 $(E(f), j_f, \pi_f)$는 단면 $s_f$를 갖고 $[E(f)] = [f] = \xi$이다.

**(3)** (i)이면 (iii)이다: 반직곱의 단면 $\iota_2$는 준동형이므로 확대의 인자계의 (5)의 (i)에 의해 그 인자계는 $0$이고 $[A \rtimes Q] = 0$이다. $[E] = 0$이면 (1)에 의해 두 확대는 동치이다.

(iii)이면 (ii)이다: $\theta : A \rtimes Q \to E$가 동치이면 $\theta \circ \iota_2$는 단면이고 준동형이므로 갈라짐이다. $(E, j, \pi)$에서 $A \rtimes Q$로의 동치가 주어졌으면 그 역함수를 $\theta$로 쓴다.

(ii)이면 (i)이다: 갈라짐 $s$의 인자계는 $0$이므로 $[E] = [f_s] = 0$이다.

**(4)** $H^2(Q, A) = \{0\}$이면 단면을 갖는 모든 확대의 류가 $0$이므로 (3)에 의해 갈라진다. 거꾸로 단면을 갖는 모든 확대가 갈라지면, $\xi \in H^2(Q, A)$에 대하여 (2)의 확대가 갈라지므로 (3)에 의해 $\xi = 0$이다.

**(5)** $H^2(Q, A) = \{\xi_1, \dots, \xi_r\}$이라 하고, $1 \le k \le r$마다 (2)에 의해 류가 $\xi_k$인 확대를 하나씩 잡는다. 단면을 갖는 확대의 류는 $\xi_1, \dots, \xi_r$ 가운데 정확히 하나이므로 (1)에 의해 이 $r$개 가운데 정확히 하나와 동치이다.
:::

## 예시와 반례

:::example[원소가 여섯인 군]
$Q = \{e, \sigma\}$이고 $A = \mathbb{Z}_3$이라 합시다. $\gcd(2, 3) = 1$이므로 어떤 작용에서든 $H^2(Q, \mathbb{Z}_3) = \{0\}$이고([[group-order-annihilates-cohomology|유한군의 위수는 코호몰로지를 없앤다]]의 (3)의 (i)), 모든 확대는 $\mathbb{Z}_3 \rtimes Q$와 동치입니다. $\mathbb{Z}_3$의 자기동형은 $a$를 $a$로 보내는 것과 $-a$로 보내는 것뿐이므로 작용은 두 가지입니다. 작용이 자명하면 $\mathbb{Z}_3 \times Q$이고, $\sigma a = -a$이면 아벨군이 아닌 군입니다. 뒤의 군에서 $x = ([1], e)$, $y = (0, \sigma)$는 $\operatorname{ord}(x) = 3$, $y \notin \langle x \rangle$, $y^2 = e$, $yxy^{-1} = x^{-1}$을 만족하고 군의 원소가 $6$개이므로 [[recognizing-dihedral-group|이면체군의 판정]]의 (4)와 (5)에 의해 $S_3$과 동형입니다.
:::

:::example[무한순환군의 2차 코호몰로지]
$Q$가 무한순환군이면 [[split-extension|군의 짧은 완전열과 갈라짐]]의 (4)의 (ii)에 의해 $Q$의 확대는 모두 갈라집니다. 따라서 (4)에 의해 모든 $Q$-가군 $A$에서 $H^2(Q, A) = \{0\}$입니다. 2-코사이클을 건드리지 않고 확대만 보고 코호몰로지를 계산한 것입니다.
:::

:::counterexample[류를 비교할 수 없는 두 확대]
위의 두 군 $\mathbb{Z}_3 \times Q$와 $S_3$은 모두 $Q$의 $\mathbb{Z}_3$에 의한 확대이고 둘 다 갈라지므로 류가 $0$입니다. 그러나 동형도 아닙니다. 두 류는 작용이 다른 두 $Q$-가군의 코호몰로지 군에 각각 들어 있는 $0$이므로 (1)을 쓸 수 없습니다. (1)은 정하는 작용이 같은 확대끼리의 말입니다.
:::

## 확인 질문

:::check[$A = \{0\}$이거나 $Q$의 원소가 하나이면 정리는 무엇을 말하는가?]
두 경우 모두 $H^2(Q, A) = \{0\}$이므로 단면을 갖는 확대는 서로 모두 동치입니다. 앞의 경우에는 $\pi : E \to Q$가, 뒤의 경우에는 $j : A \to E$가 동형사상입니다.
:::

:::check[두 확대의 가운데 군이 동형이면 류도 같은가?]
그렇지 않습니다. (1)은 양 끝을 지키는 동치에 관한 말입니다. $\mathbb{Z}_9$를 가운데에 둔 확대 $(\mathbb{Z}_9, j, \pi)$에서 $j$를 $-j$로 바꾸면 가운데 군은 그대로이지만 동치가 아닌 확대가 됩니다. $j([a]) = [3a]$, $\pi([x]) = [x]$로 확인할 수 있습니다.
:::
