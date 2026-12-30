---
title: 사원수 대수의 텐서곱
title_en: Tensor Products of Quaternion Algebras
aliases: [사원수 대수의 곱 공식, tensor product of quaternion algebras, multiplicativity of quaternion algebras]
kind: theorem
field: ring-theory
msc: ["16K20", "16K50"]
level: undergrad
summary: 한 계수가 같은 두 사원수 대수의 텐서곱은 다른 계수를 곱한 사원수 대수 위의 2×2 행렬대수이다. 사원수 대수를 자기 자신과 텐서곱하면 4×4 행렬대수가 되고, 두 사원수 대수의 텐서곱이 4×4 행렬대수인 것은 둘이 동형일 때뿐이다. 브라우어 군에서는 사원수 대수의 류가 계수에 대하여 곱셈적이고 제곱이 1이다.
requires: [field, characteristic-of-a-ring, quaternion-algebra, conjugation-and-reduced-norm, tensor-product-of-algebras, matrix-ring-over-a-ring, central-simple-algebra, simple-ring, splitting-criterion-for-quaternion-algebras, enveloping-algebra-criterion, brauer-group, center-and-opposite-ring, quaternion, linear-maps-over-a-field, hilbert-symbol]
proof: full
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion Algebras and Brauer group, Lemma 7.6, p.85; Lemma 7.13 과 증명, p.86"
    checked: original
    note: "(1)은 Lemma 7.13 이고, 텐서곱 안에서 서로 교환하는 두 사원수 대수를 찾는 증명의 길도 같다. 출처의 둘째 대수는 (c, −ac²) 로 적혀 있다. 출처의 표준기저로 계산하면 그 대수를 만드는 두 원소 1 ⊗ f₂ 와 e₁ ⊗ f₃ 의 제곱은 c 와 a·(−ac) = −a²c 이므로, 이 항목은 Quat(c, −a²c) 로 적는다. (2)의 앞부분은 Lemma 7.6 의 증명에 있다. 출처는 브라우어 군의 등식으로 적고, 이 항목은 (1)과 (2)에서 대수의 동형으로 적은 다음 (3)에서 브라우어 군의 등식으로 옮긴다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "5절 Constructive rereading of a proof by Becher, Some results about quaternion algebras, Theorem 5.2 (5)–(6), p.12; Lemma 5.9 의 각주 16, p.14"
    checked: original
    note: "(1)의 두 동형이 증명 없이 적혀 있고, 각주 16 은 그것을 브라우어 군의 등식으로 다시 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $a, b, c \in k^{\times}$라 하자. $\operatorname{Quat}_k(a, b)$와 $k$ 위의 사원수 대수는 [[quaternion-algebra|체 위의 사원수 대수]]의 것, 대수의 텐서곱은 [[tensor-product-of-algebras|체 위의 대수의 텐서곱]]의 것, 행렬대수는 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 것, 반대환 $Q^{\mathrm{op}}$는 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. 브라우어 군 $\operatorname{Br}(k)$와 중심 단순 대수의 류 $[A]$는 [[brauer-group|브라우어 군]]의 것이고, 사원수 대수는 중심 단순 대수이므로 류를 갖는다. 동형은 모두 $k$-대수의 동형이다. 다음이 성립한다.

1. (한 계수가 같을 때)
   - (i) 다음 동형이 있다.
     $$
     \begin{aligned}
     &\operatorname{Quat}_k(a, b) \\
     &\quad \otimes_k \operatorname{Quat}_k(a, c) \\
     &\cong \operatorname{Quat}_k(a, bc) \\
     &\quad \otimes_k M_{2 \times 2}(k) \\
     &\cong M_{2 \times 2}(\operatorname{Quat}_k(a, bc))
     \end{aligned}
     $$
   - (ii) 다음 동형이 있다.
     $$
     \begin{aligned}
     &\operatorname{Quat}_k(a, c) \\
     &\quad \otimes_k \operatorname{Quat}_k(b, c) \\
     &\cong M_{2 \times 2}(\operatorname{Quat}_k(ab, c))
     \end{aligned}
     $$
2. (자기 자신과의 텐서곱) $Q$가 $k$ 위의 사원수 대수이면 $Q \cong Q^{\mathrm{op}}$이고 $Q \otimes_k Q \cong M_{4 \times 4}(k)$이다.
3. (브라우어 군에서) $Q$와 $Q'$이 $k$ 위의 사원수 대수라 하자.
   - (i) $\operatorname{Br}(k)$에서 다음이 성립한다.
     $$
     \begin{aligned}
     &[\operatorname{Quat}_k(a, b)][\operatorname{Quat}_k(a, c)] \\
     &\quad = [\operatorname{Quat}_k(a, bc)], \\
     &[\operatorname{Quat}_k(a, c)][\operatorname{Quat}_k(b, c)] \\
     &\quad = [\operatorname{Quat}_k(ab, c)]
     \end{aligned}
     $$
   - (ii) $[Q]^2 = 1$이다. $[Q] = 1$인 것은 정확히 $Q \cong M_{2 \times 2}(k)$일 때이다.
   - (iii) 다음은 서로 동치이다. (가) $Q \cong Q'$이다. (나) $[Q] = [Q']$이다. (다) $Q \otimes_k Q' \cong M_{4 \times 4}(k)$이다.
:::

:::english
Let $k$ be a field of characteristic different from $2$ and let $a, b, c \in k^{\times}$. The algebra $\operatorname{Quat}_k(a, b)$ and quaternion algebras over $k$ are those of the entry on quaternion algebras over a field, tensor products of algebras are those of the entry on tensor products of algebras over a field, matrix algebras are those of the entry on matrix rings, and the opposite ring $Q^{\mathrm{op}}$ is that of the entry on the center and the opposite ring. The Brauer group $\operatorname{Br}(k)$ and the class $[A]$ of a central simple algebra are those of the entry on the Brauer group; quaternion algebras are central simple, so they have classes. All isomorphisms are isomorphisms of $k$-algebras. The following hold.

1. (One coefficient in common)
   - (i) There are isomorphisms
     $$
     \begin{aligned}
     &\operatorname{Quat}_k(a, b) \\
     &\quad \otimes_k \operatorname{Quat}_k(a, c) \\
     &\cong \operatorname{Quat}_k(a, bc) \\
     &\quad \otimes_k M_{2 \times 2}(k) \\
     &\cong M_{2 \times 2}(\operatorname{Quat}_k(a, bc)).
     \end{aligned}
     $$
   - (ii) There is an isomorphism
     $$
     \begin{aligned}
     &\operatorname{Quat}_k(a, c) \\
     &\quad \otimes_k \operatorname{Quat}_k(b, c) \\
     &\cong M_{2 \times 2}(\operatorname{Quat}_k(ab, c)).
     \end{aligned}
     $$
2. (Tensor product with itself) If $Q$ is a quaternion algebra over $k$, then $Q \cong Q^{\mathrm{op}}$ and $Q \otimes_k Q \cong M_{4 \times 4}(k)$.
3. (In the Brauer group) Let $Q$ and $Q'$ be quaternion algebras over $k$.
   - (i) In $\operatorname{Br}(k)$ the following hold.
     $$
     \begin{aligned}
     &[\operatorname{Quat}_k(a, b)][\operatorname{Quat}_k(a, c)] \\
     &\quad = [\operatorname{Quat}_k(a, bc)], \\
     &[\operatorname{Quat}_k(a, c)][\operatorname{Quat}_k(b, c)] \\
     &\quad = [\operatorname{Quat}_k(ab, c)].
     \end{aligned}
     $$
   - (ii) $[Q]^2 = 1$. Moreover $[Q] = 1$ exactly when $Q \cong M_{2 \times 2}(k)$.
   - (iii) The following are equivalent. (a) $Q \cong Q'$. (b) $[Q] = [Q']$. (c) $Q \otimes_k Q' \cong M_{4 \times 4}(k)$.
:::

## 직관

사원수 대수 둘을 텐서곱하면 $16$차원 대수가 됩니다. 그 안에는 처음 두 대수가 서로 교환하며 들어 있습니다. 그런데 같은 $16$차원 대수를 서로 교환하는 다른 두 사원수 대수로 쪼갤 수도 있습니다. $i$를 하나 고르고 $j \otimes j'$을 짝지으면 제곱이 $a$와 $bc$인 두 원소가 되고, 남은 원소들로 만든 둘째 사원수 대수는 행렬대수입니다.

행렬의 크기를 무시하는 곳이 브라우어 군입니다. 거기서 (1)은 "$b$ 자리의 곱을 류의 곱으로 옮긴다"는 말이 됩니다. $\mathbb{Q}_p$의 힐베르트 기호가 $(a, bc)_p = (a, b)_p(a, c)_p$인 것과 같은 모양이고, 류의 제곱이 $1$인 것은 $1$과 $-1$의 제곱이 $1$인 것과 닮았습니다. 다만 (3)은 힐베르트 기호가 곱셈적이지 않은 체에서도 성립합니다. 기호의 값은 둘뿐이지만 류는 서로 다른 나눗셈대수를 구별하기 때문입니다.

## 증명

:::idea
(1)은 $I = i \otimes 1$, $J = j \otimes j'$과 $I' = 1 \otimes j'$, $J' = i \otimes l'$이 저마다 사원수 대수를 이루고 서로 교환한다는 계산이다. (2)는 켤레가 $Q \cong Q^{\mathrm{op}}$를 준다는 것이고, (3)은 (1)과 (2)를 류로 읽은 것이다.
:::

:::hint
$I'$과 $J'$의 제곱을 계산한다. $\operatorname{Quat}_k(c, -a^2c)$는 왜 행렬대수인가?
:::

:::hint
(3)의 (iii)에서 $[Q']^{-1} = [Q']$이다. $[Q][Q'] = 1$은 무슨 뜻인가?
:::

:::proof
**1의 증명.** (i) $\operatorname{Quat}_k(a, b)$의 기저를 $1, i, j, l$, $\operatorname{Quat}_k(a, c)$의 기저를 $1, i', j', l'$로 쓰고 $T = \operatorname{Quat}_k(a, b) \otimes_k \operatorname{Quat}_k(a, c)$라 하자.
$$
\begin{aligned}
I &= i \otimes 1, & J &= j \otimes j', \\
I' &= 1 \otimes j', & J' &= i \otimes l'
\end{aligned}
$$
로 둔다. 체 위의 대수의 텐서곱의 곱셈으로 계산하면
$$
\begin{aligned}
I^2 &= a, \quad J^2 = b \cdot c = bc, \\
IJ &= ij \otimes j' = -ji \otimes j' = -JI, \\
I'^2 &= c, \quad J'^2 = a \cdot (-ac) = -a^2c, \\
I'J' &= i \otimes j'l' = -i \otimes l'j' = -J'I'
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
II' &= i \otimes j' = I'I, \\
IJ' &= i^2 \otimes l' = J'I, \\
JI' &= j \otimes j'^2 = I'J, \\
JJ' &= ji \otimes j'l' = (-ij) \otimes (-l'j') \\
&= J'J
\end{aligned}
$$
이다. 체 위의 사원수 대수의 (2)의 (i)에 의해 $i$, $j$를 $I$, $J$로 보내는 준동형 $f : \operatorname{Quat}_k(a, bc) \to T$와, $i$, $j$를 $I'$, $J'$으로 보내는 준동형 $g : \operatorname{Quat}_k(c, -a^2c) \to T$가 있다. $f$의 값은 $1, I, J, IJ$의 일차결합이고 $g$의 값은 $1, I', J', I'J'$의 일차결합이므로 $f$의 값과 $g$의 값은 언제나 교환한다. 체 위의 대수의 텐서곱의 (3)에 의해 $k$-대수 준동형
$$
\begin{aligned}
h : {}& \operatorname{Quat}_k(a, bc) \\
&\otimes_k \operatorname{Quat}_k(c, -a^2c) \to T
\end{aligned}
$$
가 있다. 왼쪽은 체 위의 사원수 대수의 (3)과 [[central-simple-algebra|중심 단순 대수]]의 (4)의 (iii)에 의해 단순환이므로 [[simple-ring|단순환]]의 (4)에 의해 $h$는 단사이다. 체 위의 대수의 텐서곱의 (1)의 (iii)에 의해 두 쪽은 모두 $16$차원이므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)에 의해 $h$는 동형사상이다.

체 위의 사원수 대수의 (4)의 (ii)에 의해 $\operatorname{Quat}_k(c, -a^2c) \cong \operatorname{Quat}_k(c, -c)$이고, [[splitting-criterion-for-quaternion-algebras|사원수 대수가 행렬대수일 조건]]의 (3)의 (i)에 의해 이것은 $M_{2 \times 2}(k)$와 동형이다. 체 위의 대수의 텐서곱의 (4)의 (i)에 의해 첫째 동형을 얻고, 같은 항목의 (4)의 (ii)와 (5)의 (i)에 의해 둘째 동형을 얻는다.

(ii) 체 위의 사원수 대수의 (4)의 (i)에 의해 $\operatorname{Quat}_k(a, c) \cong \operatorname{Quat}_k(c, a)$, $\operatorname{Quat}_k(b, c) \cong \operatorname{Quat}_k(c, b)$이다. (i)에 의해 두 대수의 텐서곱은 $M_{2 \times 2}(\operatorname{Quat}_k(c, ab))$와 동형이고, $\operatorname{Quat}_k(c, ab) \cong \operatorname{Quat}_k(ab, c)$이므로 환 위의 행렬환의 (4)의 (i)과 (8)에 의해 (ii)가 나온다.

**2의 증명.** [[conjugation-and-reduced-norm|사원수 대수의 켤레와 노름 형식]]의 (1)의 (i)과 (3)의 (iii)에 의해 켤레는 $k$-대수의 동형사상 $Q \to Q^{\mathrm{op}}$이다. $Q$는 $4$차원 중심 단순 대수이므로 [[enveloping-algebra-criterion|반대환과의 텐서곱에 의한 판정]]의 (1)에 의해 $Q \otimes_k Q^{\mathrm{op}} \cong M_{4 \times 4}(k)$이다. 체 위의 대수의 텐서곱의 (4)의 (i)에 의해 $Q \otimes_k Q \cong Q \otimes_k Q^{\mathrm{op}}$이다.

**3의 증명.** (i) 브라우어 군의 (3)에 의해 왼쪽은 텐서곱의 류이고, 같은 항목의 (1)의 (ii)와 (2)에 의해 $[M_{2 \times 2}(A)] = [A]$이며 동형인 대수의 류는 같다. (1)을 쓴다.

(ii) (2)와 브라우어 군의 (4)의 (i)에 의해 $[Q]^2 = [Q \otimes_k Q] = 1$이다. 같은 (4)의 (i)에 의해 $[Q] = 1$인 것은 정확히 $Q \cong M_{n \times n}(k)$인 자연수 $n$이 있을 때이고, $\dim_k Q = 4$이므로 그런 $n$은 $2$뿐이다.

(iii) $\dim_k Q = \dim_k Q' = 4$이므로 브라우어 군의 (4)의 (ii)에 의해 (가)와 (나)는 동치이다. (ii)에 의해 $[Q']^{-1} = [Q']$이므로 $[Q] = [Q']$인 것은 정확히 $[Q \otimes_k Q'] = [Q][Q'] = 1$일 때이다. 브라우어 군의 (4)의 (i)에 의해 이것은 정확히 $Q \otimes_k Q' \cong M_{n \times n}(k)$인 자연수 $n$이 있을 때이고, $\dim_k(Q \otimes_k Q') = 16$이므로 그런 $n$은 $4$뿐이다.
:::

## 예시와 반례

:::example[$\mathbf{H} \otimes_{\mathbb{R}} \mathbf{H}$]
[[quaternion|실수의 사원수]] $\mathbf{H}$는 $\operatorname{Quat}_{\mathbb{R}}(-1, -1)$과 동형이므로 (2)에 의해 $\mathbf{H} \otimes_{\mathbb{R}} \mathbf{H} \cong M_{4 \times 4}(\mathbb{R})$입니다. (1)로도 같은 답이 나옵니다. $bc = (-1)(-1) = 1$이고 $\operatorname{Quat}_{\mathbb{R}}(-1, 1)$은 $M_{2 \times 2}(\mathbb{R})$와 동형이므로, 텐서곱은 $M_{2 \times 2}(M_{2 \times 2}(\mathbb{R}))$와 동형입니다.
:::

:::example[두 나눗셈대수의 텐서곱에서 새 나눗셈대수를 찾기]
$\operatorname{Quat}_{\mathbb{Q}}(-1, -1)$과 $\operatorname{Quat}_{\mathbb{Q}}(-1, -3)$의 노름 형식은 $x^2 + y^2 + z^2 + w^2$과 $x^2 + y^2 + 3z^2 + 3w^2$이고 둘 다 비등방이므로 두 대수는 나눗셈환입니다. (1)에 의해 텐서곱은 $M_{2 \times 2}(\operatorname{Quat}_{\mathbb{Q}}(-1, 3))$과 동형입니다. $3$은 유리수의 제곱 둘의 합이 아니므로 $\operatorname{Quat}_{\mathbb{Q}}(-1, 3)$은 나눗셈환이고, 텐서곱은 $M_{4 \times 4}(\mathbb{Q})$와 동형이 아닙니다. (3)의 (iii)에 의해 처음의 두 대수는 동형이 아닙니다.

세 대수는 모두 나눗셈환이므로 [[hilbert-symbol|힐베르트 기호]]는 $(-1, -1)_{\mathbb{Q}} = (-1, -3)_{\mathbb{Q}} = (-1, 3)_{\mathbb{Q}} = -1$입니다. 앞의 둘을 곱하면 $1$이므로, $\mathbb{Q}$의 힐베르트 기호는 곱셈적이지 않습니다.
:::

:::counterexample[나눗셈환끼리의 텐서곱이 나눗셈환이 아닐 수 있다]
$\mathbf{H}$는 나눗셈환이지만 $\mathbf{H} \otimes_{\mathbb{R}} \mathbf{H}$에는 영인자가 있습니다. $u = \mathbf{i} \otimes \mathbf{i}$의 제곱은 $(-1)(-1) = 1$이고 $u \ne \pm 1$이므로
$$
(u - 1)(u + 1) = 0
$$
이고 두 인수는 $0$이 아닙니다. (1)의 텐서곱도 언제나 $2 \times 2$ 행렬대수이므로 나눗셈환이 아닙니다.
:::

## 확인 질문

:::check[$\operatorname{Quat}_k(a, b) \otimes_k \operatorname{Quat}_k(a, -b)$는 어떤 대수인가?]
(1)에 의해 $M_{2 \times 2}(\operatorname{Quat}_k(a, -b^2))$과 동형이고, $\operatorname{Quat}_k(a, -b^2) \cong \operatorname{Quat}_k(a, -1)$입니다. $b$에 상관없습니다.
:::

:::check[$Q \cong Q^{\mathrm{op}}$이면 $Q$가 가환환인가?]
아닙니다. $Q^{\mathrm{op}} = Q$인 것이 가환환이라는 뜻이고, 동형인 것은 곱의 순서를 바꾸는 전단사 하나가 있다는 뜻입니다. 사원수 대수에서는 켤레가 그런 함수입니다.
:::
