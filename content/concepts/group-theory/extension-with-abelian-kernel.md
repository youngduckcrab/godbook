---
title: 아벨군을 핵으로 갖는 확대
title_en: "Extensions with Abelian Kernel"
aliases: [가군에 의한 확대, 중심 확대, 확대의 동치, 확대의 단면, 확대가 정하는 작용, extension by a module, central extension, equivalence of extensions, section of an extension]
kind: definition
field: group-theory
msc: ["20E22", "20J06"]
level: undergrad
summary: 핵이 아벨군인 군의 확대에서는 켤레 작용이 몫군의 작용으로 내려와 핵이 가군이 된다. 이 작용이 정해진 확대를 가군에 의한 확대라 하고, 작용이 자명한 것이 중심 확대이다. 양 끝을 지키는 준동형으로 확대의 동치를 정하고, 준동형일 필요가 없는 단면을 정한다. 몫군이 유한하면 단면은 언제나 있다.
requires: [group, function, number-groups, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, split-extension, g-module, subgroup-examples, normal-subgroup, canonical-homomorphism, semidirect-product, choice-function, index-two-subgroup-is-normal, recognizing-dihedral-group, quaternion-group]
sources:
  - ref: mathlib4-group-cohomology
    loc: "GroupTheory/GroupExtension/Defs.lean:72–84 (GroupExtension), 136–150 (conjAct, inl_conjAct_comm), 152–160 (Equiv), 197–202, 217–235 (symm, trans, refl), 239–245 (Section), 269–271 (Splitting); GroupTheory/GroupExtension/Basic.lean:38–42 (surjInvRightHom), 95–101 (equivComp), 110–138 (ofMonoidHom)"
    checked: original
    note: "출처의 GroupExtension N E G 는 핵 N 이 아벨군일 것을 요구하지 않고, conjAct 는 E 가 N 에 켤레로 작용하는 준동형 E → Aut(N) 이다. 이 항목은 핵이 아벨군일 때 그 작용이 몫군 Q 로 내려온다는 것에서 시작한다. 출처의 Equiv 는 두 그림을 맞바꾸게 하는 동형사상으로 정의되고, 그런 준동형이면 충분하다는 것이 ofMonoidHom 이다. (3)의 (i)이다. Section 은 준동형일 것을 요구하지 않는 오른쪽 역함수이고 이 항목의 단면과 같다. 출처의 surjInvRightHom 은 전사인 준동형의 오른쪽 역함수를 선택 공리로 잡는다. 이 항목은 Q 가 유한군이면 단면이 있다는 것을 보이고, Q 가 무한군이면 단면을 주어진 것으로 둔다."
  - ref: hatui-singla-projective-representations
    loc: "3절 첫머리 p.11 (중심 확대와 μ(1) = 1 인 단면 μ)"
    checked: original
    note: "출처는 중심 확대 1 → A → G* → G → 1 에서 μ(1) = 1 인 단면 μ : G → G* 를 잡아 쓴다. (4)의 (i)의 둘째 문장이 이런 단면에 관한 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$Q$가 [[group|군]]이고 $A$가 [[number-groups|덧셈 표기]]로 쓰는 아벨군이라 하자. 군의 짧은 완전열
$$
1 \to A \xrightarrow{\ j\ } E \xrightarrow{\ \pi\ } Q \to 1
$$
과 확대, 갈라짐은 [[split-extension|군의 짧은 완전열과 갈라짐]]의 것이고, 이 확대를 $(E, j, \pi)$로 쓴다. $E$와 $Q$는 곱 표기로 쓰고 항등원은 둘 다 $e$이다. $j$는 [[group-homomorphism|준동형]]이므로 $a, b \in A$에서 $j(a + b) = j(a)j(b)$, $j(0) = e$, $j(-a) = j(a)^{-1}$이다. $Q$-가군은 [[g-module|G-가군]]의 것이고, 중심 $Z(E)$는 [[subgroup-examples|부분군의 예와 교집합]]의 (5)의 것이다.

**$Q$-가군의 확대.** 아래의 (1)이 주는 $Q$의 $A$ 위의 작용을 확대 $(E, j, \pi)$가 **정하는 작용**이라 한다. $A$가 처음부터 $Q$-가군이고 그 작용이 $(E, j, \pi)$가 정하는 작용과 같으면, $(E, j, \pi)$를 $Q$의 **$Q$-가군 $A$에 의한 확대**(extension of $Q$ by the $Q$-module $A$)라 한다. $j(A) \subseteq Z(E)$인 확대를 **중심 확대**(central extension)라 한다.

**동치.** $(E, j, \pi)$와 $(E', j', \pi')$이 $Q$의 $A$에 의한 확대라 하자. $\theta \circ j = j'$이고 $\pi' \circ \theta = \pi$인 준동형 $\theta : E \to E'$을 두 **확대의 동치**(equivalence of extensions)라 하고, 이런 $\theta$가 있으면 두 확대가 **동치**(equivalent)라 한다.

**단면.** $\pi \circ s = i_Q$인 [[function|함수]] $s : Q \to E$를 확대 $(E, j, \pi)$의 **단면**(section)이라 한다. $s$가 준동형일 것은 요구하지 않는다. 갈라짐은 준동형인 단면이다. 단면이 하나라도 있는 확대를 **단면을 갖는** 확대라 한다.

확대 $(E, j, \pi)$가 주어졌다고 하자. 다음이 성립한다.

1. (정하는 작용) $A$ 위의 $Q$의 작용으로서 모든 $x \in E$, $a \in A$에서
   $$
   j(\pi(x)a) = x\,j(a)\,x^{-1}
   $$
   인 것이 정확히 하나 있고, 이 작용으로 $A$는 $Q$-가군이다.
2. (중심 확대) $(E, j, \pi)$가 중심 확대인 것은 정확히 (1)의 작용이 자명할 때이다. 따라서 중심 확대는 자명한 $Q$-가군 $A$에 의한 확대이다. $E$가 아벨군이면 $(E, j, \pi)$는 중심 확대이다.
3. (동치) $(E', j', \pi')$이 $Q$의 $A$에 의한 확대이고 $\theta : E \to E'$이 확대의 동치라 하자.
   - (i) $\theta$는 [[group-isomorphism|동형사상]]이고, $\theta^{-1} : E' \to E$도 확대의 동치이다. 항등함수 $i_E$는 확대의 동치이고, 확대의 동치의 합성은 확대의 동치이다.
   - (ii) 두 확대가 정하는 작용은 같다. 따라서 $A$가 $Q$-가군이고 두 확대 가운데 하나가 $Q$-가군 $A$에 의한 확대이면 다른 하나도 그렇다.
   - (iii) $s$가 $(E, j, \pi)$의 단면이면 $\theta \circ s$는 $(E', j', \pi')$의 단면이다.
4. (단면) $A$를 (1)의 작용으로 $Q$-가군으로 보자.
   - (i) $Q$가 유한군이면 $(E, j, \pi)$는 단면을 갖는다. 단면이 있으면 $s(e) = e$인 단면 $s$도 있다.
   - (ii) $s$가 단면이면, 각 $x \in E$에 대하여 $x = j(a)s(q)$인 $a \in A$와 $q \in Q$가 정확히 하나씩 있고 $q = \pi(x)$이다.
   - (iii) $s$가 단면이면 모든 $q \in Q$, $a \in A$에서 $s(q)j(a) = j(qa)s(q)$이다.
5. (반직곱) $A$가 $Q$-가군이고 $\alpha(q)(a) = qa$인 준동형 $\alpha : Q \to \operatorname{Aut}(A)$를 생각하자. [[semidirect-product|반직곱]] $A \rtimes_\alpha Q$를 $A \rtimes Q$로 쓴다. 곧 $A \times Q$ 위의 연산은
   $$
   (a, x)(b, y) = (a + xb,\ xy)
   $$
   이다. $(A \rtimes Q, \iota_1, p_2)$는 $Q$의 $Q$-가군 $A$에 의한 확대이고 $\iota_2$는 그 갈라짐이다.
6. (정규부분군) $F$가 군이고 $B$가 $F$의 [[normal-subgroup|정규부분군]]이며 아벨군이라 하자. $B$를 곱 표기로 쓰면, 포함 함수 $B \to F$와 [[canonical-homomorphism|표준 준동형]] $F \to F/B$는 $F/B$의 $B$에 의한 확대를 주고, 이 확대가 정하는 작용은 G-가군의 (8)의 (i)의 작용이다.
:::

:::english
Let $Q$ be a group and let $A$ be an abelian group written additively. Short exact sequences of groups
$$
1 \to A \xrightarrow{\ j\ } E \xrightarrow{\ \pi\ } Q \to 1,
$$
extensions and splittings are those of the entry on split extensions, and this extension is written $(E, j, \pi)$. The groups $E$ and $Q$ are written multiplicatively, both with identity $e$. Since $j$ is a homomorphism, $j(a + b) = j(a)j(b)$, $j(0) = e$ and $j(-a) = j(a)^{-1}$ for $a, b \in A$. A $Q$-module is as in the entry on modules over a group, and $Z(E)$ denotes the center.

**Extensions by a $Q$-module.** The action of $Q$ on $A$ given by (1) below is called the action **determined by** the extension $(E, j, \pi)$. If $A$ is a $Q$-module from the start and its action equals the one determined by $(E, j, \pi)$, then $(E, j, \pi)$ is called an **extension of $Q$ by the $Q$-module $A$**. An extension with $j(A) \subseteq Z(E)$ is called a **central extension**.

**Equivalence.** Let $(E, j, \pi)$ and $(E', j', \pi')$ be extensions of $Q$ by $A$. A homomorphism $\theta : E \to E'$ with $\theta \circ j = j'$ and $\pi' \circ \theta = \pi$ is called an **equivalence of extensions**, and if such a $\theta$ exists the two extensions are called **equivalent**.

**Sections.** A function $s : Q \to E$ with $\pi \circ s = i_Q$ is called a **section** of the extension $(E, j, \pi)$. It is not required that $s$ be a homomorphism. A splitting is a section that is a homomorphism. An extension with at least one section is said to **have a section**.

Let an extension $(E, j, \pi)$ be given. The following hold.

1. (The action determined) There is exactly one action of $Q$ on $A$ with
   $$
   j(\pi(x)a) = x\,j(a)\,x^{-1}
   $$
   for all $x \in E$, $a \in A$, and with this action $A$ is a $Q$-module.
2. (Central extensions) $(E, j, \pi)$ is a central extension exactly when the action in (1) is trivial. Hence central extensions are the extensions by the trivial $Q$-module $A$. If $E$ is abelian, then $(E, j, \pi)$ is a central extension.
3. (Equivalence) Let $(E', j', \pi')$ be an extension of $Q$ by $A$ and let $\theta : E \to E'$ be an equivalence of extensions.
   - (i) $\theta$ is an isomorphism, and $\theta^{-1} : E' \to E$ is also an equivalence of extensions. The identity function $i_E$ is an equivalence of extensions, and a composition of equivalences of extensions is an equivalence of extensions.
   - (ii) The two extensions determine the same action. Hence if $A$ is a $Q$-module and one of the two extensions is an extension by the $Q$-module $A$, then so is the other.
   - (iii) If $s$ is a section of $(E, j, \pi)$, then $\theta \circ s$ is a section of $(E', j', \pi')$.
4. (Sections) Regard $A$ as a $Q$-module by the action in (1).
   - (i) If $Q$ is a finite group, then $(E, j, \pi)$ has a section. If there is a section, then there is a section $s$ with $s(e) = e$.
   - (ii) If $s$ is a section, then for each $x \in E$ there are exactly one $a \in A$ and exactly one $q \in Q$ with $x = j(a)s(q)$, and $q = \pi(x)$.
   - (iii) If $s$ is a section, then $s(q)j(a) = j(qa)s(q)$ for all $q \in Q$, $a \in A$.
5. (Semidirect products) Let $A$ be a $Q$-module and consider the homomorphism $\alpha : Q \to \operatorname{Aut}(A)$ with $\alpha(q)(a) = qa$. The semidirect product $A \rtimes_\alpha Q$ is written $A \rtimes Q$. That is, the operation on $A \times Q$ is
   $$
   (a, x)(b, y) = (a + xb,\ xy).
   $$
   Then $(A \rtimes Q, \iota_1, p_2)$ is an extension of $Q$ by the $Q$-module $A$, and $\iota_2$ is a splitting of it.
6. (Normal subgroups) Let $F$ be a group and let $B$ be a normal subgroup of $F$ that is abelian. With $B$ written multiplicatively, the inclusion $B \to F$ and the canonical homomorphism $F \to F/B$ give an extension of $F/B$ by $B$, and the action determined by this extension is the one in (8)(i) of the entry on modules over a group.
:::

## 직관

확대 $E$ 안에서 $A$와 $Q$는 같은 자격으로 들어 있지 않습니다. $A$는 부분군으로 들어 있고, $Q$는 $E$의 원소를 $A$만큼 뭉뚱그려 본 모습입니다. $E$의 원소 $x$로 $A$의 원소를 켤레로 옮길 때, $A$가 아벨군이면 $x$를 $A$의 원소만큼 바꾸어도 결과가 같습니다. 그래서 $E$의 켤레 작용은 $Q$의 작용으로 내려오고, 아벨군 $A$는 저절로 $Q$-가군이 됩니다. (1)이 이것입니다. 핵이 아벨군이 아니면 이 논증은 통하지 않습니다.

두 확대를 비교할 때는 가운데 군만 보지 않고 $A$가 들어간 방식과 $Q$로 나가는 방식까지 봅니다. 동치는 양 끝을 건드리지 않는 준동형이고, (3)은 그런 준동형이 있기만 하면 저절로 동형사상이 된다고 말합니다.

단면은 $Q$의 원소마다 $E$에서 대표를 하나씩 뽑은 것입니다. 단면을 하나 정하면 (4)의 (ii)에 의해 $E$의 원소는 순서쌍 $(a, q)$로 적힙니다. 집합으로는 언제나 $A \times Q$와 같은 셈이고, 확대마다 다른 것은 곱하는 규칙뿐입니다. $Q$가 무한군이면 대표를 무한히 많이 뽑아야 하므로, 뽑는 함수가 주어졌다고 가정합니다.

## 증명

:::idea
$\pi(x) = \pi(x')$이면 $x' = x\,j(c)$이고, $A$가 아벨군이므로 $j(c)$로 만든 켤레는 $j(A)$의 원소를 움직이지 않는다. 동치에 관한 주장은 $j(A) = \operatorname{Ker} \pi$에서 원소를 따라가 얻는다.
:::

:::hint
(1)에서는 $q \in Q$와 $a \in A$를 정하고, $\pi(x) = q$인 $x$마다 $x\,j(a)\,x^{-1} = j(b)$인 $b$를 생각한다. 이 $b$가 $x$를 바꾸어도 그대로인지 본다.
:::

:::hint
(3)의 (i)에서 $\theta$가 전사임을 보이려면, $y \in E'$에 대하여 $\pi(x) = \pi'(y)$인 $x \in E$를 잡고 $y\,\theta(x)^{-1}$을 살핀다.
:::

:::proof
$j(A) = \operatorname{Ker} \pi$이고 $j$는 단사, $\pi$는 전사이다. [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (2)에 의해 $\pi(x) = \pi(x')$이면 $x^{-1}x' \in j(A)$, $x'x^{-1} \in j(A)$이다. 이것을 계속 쓴다.

**(1)** $q \in Q$, $a \in A$라 하고 $\pi(x) = q$인 $x \in E$를 생각하자. $\pi$가 전사이므로 이런 $x$가 있다. $j(A)$는 $E$의 정규부분군이므로(군의 짧은 완전열과 갈라짐의 (1)) $x\,j(a)\,x^{-1} \in j(A)$이고, $j$가 단사이므로 $x\,j(a)\,x^{-1} = j(b)$인 $b \in A$가 정확히 하나 있다. $x' \in E$도 $\pi(x') = q$이면 $x' = x\,j(c)$인 $c \in A$가 있고, $A$가 아벨군이므로
$$
\begin{aligned}
x'j(a)x'^{-1} &= x\,j(c + a - c)\,x^{-1} \\
&= x\,j(a)\,x^{-1}
\end{aligned}
$$
이다. 따라서 $b$는 $q$와 $a$만으로 정해진다. $qa = b$로 정하면 등식이 성립하고, $\pi$가 전사이므로 등식을 만족하는 함수 $Q \times A \to A$는 이것뿐이다.

$\pi(e) = e$이므로 $j(ea) = j(a)$이고 $ea = a$이다. $\pi(x) = q$, $\pi(y) = r$이면 $\pi(xy) = qr$이고
$$
\begin{aligned}
j((qr)a) &= x\bigl(y\,j(a)\,y^{-1}\bigr)x^{-1} \\
&= x\,j(ra)\,x^{-1} = j(q(ra))
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
j(q(a + b)) &= x\,j(a)\,x^{-1}\,x\,j(b)\,x^{-1} \\
&= j(qa + qb)
\end{aligned}
$$
이다. $j$가 단사이므로 $(qr)a = q(ra)$, $q(a + b) = qa + qb$이고 $A$는 $Q$-가군이다.

**(2)** $j(A) \subseteq Z(E)$라는 것은 모든 $x \in E$, $a \in A$에서 $x\,j(a)\,x^{-1} = j(a)$라는 것이다. (1)의 등식과 $j$의 단사성에 의해 이것은 모든 $x$, $a$에서 $\pi(x)a = a$라는 것과 같고, $\pi$가 전사이므로 작용이 자명하다는 것과 같다. $E$가 아벨군이면 $Z(E) = E$이다.

**(3)** (i) $\theta(x) = e$이면 $\pi(x) = \pi'(\theta(x)) = e$이므로 $x = j(a)$인 $a \in A$가 있고, $j'(a) = \theta(j(a)) = e$이므로 $a = 0$, $x = e$이다. 따라서 $\theta$는 단사이다. $y \in E'$이라 하자. $\pi(x) = \pi'(y)$인 $x \in E$를 잡으면 $\pi'(\theta(x)) = \pi'(y)$이므로 $y = j'(a)\theta(x)$인 $a \in A$가 있고, $y = \theta(j(a)x)$이다. 따라서 $\theta$는 전사이고 동형사상이다. $\theta^{-1}$은 [[group-isomorphism|군의 동형]]의 (1)에 의해 준동형이고, $\theta \circ j = j'$과 $\pi' \circ \theta = \pi$에서 $\theta^{-1} \circ j' = j$, $\pi \circ \theta^{-1} = \pi'$이다. $i_E \circ j = j$, $\pi \circ i_E = \pi$이다. $\theta' : E' \to E''$이 $(E', j', \pi')$과 $(E'', j'', \pi'')$의 동치이면 $\theta' \circ \theta \circ j = \theta' \circ j' = j''$이고 $\pi'' \circ \theta' \circ \theta = \pi' \circ \theta = \pi$이다.

(ii) $(E, j, \pi)$가 정하는 작용의 값을 $qa$로 쓰자. $y \in E'$, $a \in A$라 하고 (i)에 의해 $y = \theta(x)$인 $x \in E$를 잡으면 $\pi'(y) = \pi(x)$이고
$$
\begin{aligned}
j'(\pi'(y)a) &= \theta\bigl(j(\pi(x)a)\bigr) \\
&= \theta(x)\,\theta(j(a))\,\theta(x)^{-1} \\
&= y\,j'(a)\,y^{-1}
\end{aligned}
$$
이다. 따라서 이 작용은 $(E', j', \pi')$에 대한 (1)의 등식을 만족하고, (1)의 유일성에 의해 $(E', j', \pi')$이 정하는 작용이다.

(iii) $\pi' \circ \theta \circ s = \pi \circ s = i_Q$이다.

**(4)** (i) $q \in Q$마다 $E_q = \{x \in E : \pi(x) = q\}$로 두자. $\pi$가 전사이므로 $E_q \ne \emptyset$이다. $Q$가 유한군이면 $\{E_q : q \in Q\}$는 유한집합인 집합족이므로 [[choice-function|선택함수]]의 (5)에 의해 선택함수 $c$가 있고, $s(q) = c(E_q)$는 단면이다. $s$가 단면이면, $e$에서의 값만 $e$로 바꾼 함수도 $\pi(e) = e$이므로 단면이다.

(ii) $x \in E$이고 $q = \pi(x)$이면 $\pi(s(q)) = \pi(x)$이므로 $x = j(a)s(q)$인 $a \in A$가 있다. 거꾸로 $x = j(a')s(q')$이면 $\pi(x) = q'$이므로 $q' = q$이고, $j(a') = x\,s(q)^{-1} = j(a)$이므로 $a' = a$이다.

(iii) $\pi(s(q)) = q$이므로 (1)에 의해 $s(q)\,j(a)\,s(q)^{-1} = j(qa)$이다.

**(5)** $\alpha$가 준동형인 것은 G-가군의 (1)의 (i)이고, 연산의 식은 반직곱의 정의에 $\alpha(x)(b) = xb$를 넣은 것이다. 군의 짧은 완전열과 갈라짐의 (3)의 (i)에 의해 $(A \rtimes Q, \iota_1, p_2)$는 확대이고 $\iota_2$는 갈라짐이다. 이 확대가 정하는 작용에서 $q \in Q$가 $a \in A$를 보내는 원소를 $b$라 하자. $p_2(\iota_2(q)) = q$이므로 반직곱의 (3)에 의해
$$
\iota_1(b) = \iota_2(q)\,\iota_1(a)\,\iota_2(q)^{-1} = \iota_1(qa)
$$
이고 $b = qa$이다.

**(6)** 포함 함수는 단사인 준동형이고, 표준 준동형 $F \to F/B$는 표준 준동형의 (1)과 (2)에 의해 전사이고 핵이 $B$이다. 따라서 확대이다. G-가군의 (8)의 (i)의 작용은 모든 $x \in F$, $b \in B$에서 $(xB)(b) = xbx^{-1}$인 것이고, 이것이 이 확대에 대한 (1)의 등식이다.
:::

## 예시와 반례

:::example[원소가 여섯인 두 확대]
$Q = \{e, \sigma\}$가 원소가 $2$개인 군이고 $A = \mathbb{Z}_3$이라 합시다. $\mathbb{Z}_3 \times Q$는 아벨군이므로 $Q$의 $\mathbb{Z}_3$에 의한 중심 확대이고, 정하는 작용은 자명합니다.

$S_3$에서 $r = (1\ 2\ 3)$, $t = (1\ 2)$라 하고 $j([k]) = r^k$로 두면, $j$의 상 $\langle r \rangle$는 [[index-two-subgroup-is-normal|지표가 2인 부분군]]이므로 정규이고 몫군의 원소는 $2$개입니다. $S_3$은 이렇게 $Q$의 $\mathbb{Z}_3$에 의한 확대가 됩니다. [[recognizing-dihedral-group|이면체군의 판정]]의 (5)에 의해 $trt^{-1} = r^{-1}$이므로 정하는 작용은 $\sigma a = -a$입니다. $-[1] \ne [1]$이므로 이 확대는 중심 확대가 아닙니다. 양 끝이 같아도 정하는 작용이 다르면 (3)의 (ii)에 의해 두 확대는 동치가 아닙니다.
:::

:::example[원소가 넷인 순환군의 단면]
$j([a]) = [2a]$, $\pi([x]) = [x]$인 확대 $1 \to \mathbb{Z}_2 \to \mathbb{Z}_4 \to \mathbb{Z}_2 \to 1$에서 단면은 $s([0]) \in \{[0], [2]\}$, $s([1]) \in \{[1], [3]\}$인 함수이므로 모두 $4$개입니다. 이 가운데 준동형은 없습니다. 준동형이면 $s([1]) + s([1]) = s([0]) = [0]$이어야 하는데, $[1] + [1]$과 $[3] + [3]$은 모두 $[2]$이기 때문입니다. 단면은 있지만 갈라짐은 없습니다.
:::

:::counterexample[가운데 군이 같지만 동치가 아닌 두 확대]
$j([a]) = [3a]$, $j'([a]) = [-3a]$, $\pi([x]) = [x]$로 두면 $(\mathbb{Z}_9, j, \pi)$와 $(\mathbb{Z}_9, j', \pi)$는 모두 $\mathbb{Z}_3$의 $\mathbb{Z}_3$에 의한 확대입니다. 동치 $\theta : \mathbb{Z}_9 \to \mathbb{Z}_9$가 있다고 하고 $\theta([1]) = [u]$라 합시다. 모든 정수 $k$에서 $\theta([k]) = [ku]$입니다. $\pi(\theta([1])) = \pi([1])$에서 $u \equiv 1 \pmod 3$이고, $\theta(j([1])) = j'([1])$에서 $3u \equiv -3 \pmod 9$, 곧 $u \equiv -1 \pmod 3$입니다. 두 합동식은 함께 성립하지 않습니다. 동치인지는 가운데 군만으로 정해지지 않습니다.
:::

:::counterexample[아벨군이 아닌 중심 확대]
[[quaternion-group|사원수군]] $Q_8$의 중심은 $\{e, a^2\}$이고 원소가 $2$개입니다. 따라서 $Q_8$은 $Q_8/\{e, a^2\}$의 $\{e, a^2\}$에 의한 중심 확대입니다. $Q_8$은 아벨군이 아니므로 (2)의 마지막 문장의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[$Q$의 원소가 하나이면 확대 $(E, j, \pi)$의 단면은 어떤 것들인가?]
이때 $E = \operatorname{Ker} \pi = j(A)$이므로 $j$는 동형사상입니다. 단면은 $s(e)$의 값으로 정해지고, 그 값은 $E$의 아무 원소나 됩니다. 곧 단면은 $A$의 원소와 하나씩 짝을 이룹니다.
:::

:::check[$A = \{0\}$이면 단면은 몇 개인가?]
$\operatorname{Ker} \pi = \{e\}$이므로 $\pi$는 동형사상이고, 단면은 $\pi^{-1}$ 하나뿐입니다. $Q$가 무한군이어도 그렇습니다. 이 단면은 준동형이므로 갈라짐입니다.
:::
