---
title: 실수와 p진수 위의 사원수 대수
title_en: Quaternion Algebras over the Real and p-adic Numbers
aliases: [p진수체 위의 사원수 대수, 국소체 위의 사원수 대수, quaternion algebras over local fields, quaternion division algebra over the p-adic numbers]
kind: theorem
field: ring-theory
msc: ["11R52", "11E08", "16K20"]
level: undergrad
summary: 실수체와 p진수체에서는 사원수 대수가 동형을 빼면 행렬대수와 나눗셈대수 하나씩 두 가지뿐이고, 어느 쪽인지는 힐베르트 기호가 정한다. 노름 형식의 하세 불변량을 힐베르트 기호로 적고, p진수체의 4변수 비등방 이차형식은 모두 그 나눗셈대수의 노름 형식과 동치임을 보인다.
requires: [prime-number, p-adic-numbers, quaternion-algebra, conjugation-and-reduced-norm, quaternion, matrix-ring-over-a-ring, division-ring, central-simple-algebra, central-simple-algebras-of-dimension-four, splitting-criterion-for-quaternion-algebras, isomorphism-of-quaternion-algebras, tensor-product-of-quaternion-algebras, brauer-group, hilbert-symbol, hilbert-symbol-is-bilinear-and-nondegenerate, quadratic-residue, diagonalization-of-quadratic-forms, equivalent-quadratic-forms, isotropic-quadratic-form, nondegenerate-quadratic-form, hasse-invariant, classification-over-p-adic-numbers, isotropy-over-p-adic-numbers-by-invariants, characteristic-of-a-ring]
proof: full
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "7.4절 Classifying invariants over local and global fields, Lemma 7.30 과 증명, Remark 7.31, Theorem 7.32, p.93–94; 5장, Theorem 5.31, p.71–72"
    checked: original
    note: "(1), (2)와 (4)에 해당한다. 출처는 표수가 2 가 아닌 국소체에서 사원수 대수의 류가 만드는 브라우어 군의 부분군이 ±1 과 동형이고 류가 힐베르트 기호로 간다고 적는다. 출처는 4차원 비등방 이차형식이 하나뿐이라는 것(Theorem 5.31)에서 나눗셈대수가 하나뿐이라는 것을 얻고, 이 항목은 하세 불변량에 의한 분류(출처의 Theorem 7.32 와 같은 정리)로 두 가지를 함께 얻는다. 이 항목은 실수체와 p진수체만 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$K$는 $\mathbb{R}$이거나, 어떤 [[prime-number|소수]] $p$에 대한 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$이다. $a, b, a', b' \in K^{\times}$라 하자. $\operatorname{Quat}_K(a, b)$와 $K$ 위의 사원수 대수는 [[quaternion-algebra|체 위의 사원수 대수]]의 것, 노름 형식은 [[conjugation-and-reduced-norm|사원수 대수의 켤레와 노름 형식]]의 것, $\mathbf{H}$는 [[quaternion|사원수]] 전체이다. $(a, b)_K$는 [[hilbert-symbol|힐베르트 기호]]이고, 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 비등방은 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]], $\mathsf{s}_K$는 [[hasse-invariant|이차형식의 하세 불변량]]의 것이다. 행렬대수는 [[matrix-ring-over-a-ring|환 위의 행렬환]], 나눗셈환은 [[division-ring|나눗셈환]]의 것이고, 동형은 $K$-대수의 동형이다.

1. (실수) $K = \mathbb{R}$이라 하자. $a < 0$이고 $b < 0$이면 $\operatorname{Quat}_{\mathbb{R}}(a, b) \cong \mathbf{H}$이고, 그렇지 않으면 $\operatorname{Quat}_{\mathbb{R}}(a, b) \cong M_{2 \times 2}(\mathbb{R})$이다. $\mathbb{R}$ 위의 $4$차원 [[central-simple-algebra|중심 단순 대수]]는 $M_{2 \times 2}(\mathbb{R})$와 $\mathbf{H}$ 가운데 정확히 하나와 동형이다.
2. (힐베르트 기호가 정한다)
   - (i) $\operatorname{Quat}_K(a, b)$는 힐베르트 기호 $(a, b)_K = 1$이면 $M_{2 \times 2}(K)$와 동형이고, $(a, b)_K = -1$이면 나눗셈환이다.
   - (ii) $\operatorname{Quat}_K(a, b) \cong \operatorname{Quat}_K(a', b')$인 것은 정확히 $(a, b)_K = (a', b')_K$일 때이다.
   - (iii) (정확히 둘) $K$ 위의 사원수 대수이고 나눗셈환인 $D$가 동형을 빼면 정확히 하나 있다. $K$ 위의 $4$차원 중심 단순 대수는 $M_{2 \times 2}(K)$와 $D$ 가운데 정확히 하나와 동형이다.
   - (iv) (예) $D$로 다음을 잡을 수 있다. $K = \mathbb{R}$이나 $K = \mathbb{Q}_2$이면 $\operatorname{Quat}_K(-1, -1)$, $p$가 홀수이고 $K = \mathbb{Q}_p$이면 $\operatorname{Quat}_K(\varepsilon, p)$. 여기서 $\varepsilon$은 법 $p$의 [[quadratic-residue|이차비잉여]]인 정수이다.
   - (v) (브라우어 군) [[brauer-group|브라우어 군]] $\operatorname{Br}(K)$에서 사원수 대수의 류 전체의 집합은 $\{1, [D]\}$이고, 이것은 원소가 둘인 부분군이다.
3. (노름 형식의 하세 불변량) 다음이 성립한다.
   $$
   \begin{aligned}
   &\mathsf{s}_K(1, -a, -b, ab) \\
   &\quad = (-1, -1)_K\,(a, b)_K
   \end{aligned}
   $$
4. (비등방인 4변수 형식) $K = \mathbb{Q}_p$이고 $D$가 (2)의 (iii)의 나눗셈대수라 하자. $\mathbb{Q}_p$ 위의 $4$차원 벡터공간 위의 이차형식 $q$가 비등방인 것은 정확히 $q$가 $D$의 노름 형식과 동치일 때이다. 특히 $\mathbb{Q}_p$ 위의 $4$차원 비등방 이차형식은 모두 서로 동치이다.
:::

:::english
Let $K$ be $\mathbb{R}$ or the field $\mathbb{Q}_p$ of $p$-adic numbers for some prime $p$, and let $a, b, a', b' \in K^{\times}$. The algebra $\operatorname{Quat}_K(a, b)$ and quaternion algebras over $K$ are those of the entry on quaternion algebras over a field, the norm form is that of the entry on conjugation and the norm form, and $\mathbf{H}$ is the ring of all quaternions. $(a, b)_K$ is the Hilbert symbol, and the diagonal forms $\mathsf{q}[a_1, \dots, a_n]$, equivalence, the word anisotropic and $\mathsf{s}_K$ are those of the entries on diagonalization, equivalence, isotropic forms and the Hasse invariant. Matrix algebras and division rings are those of the corresponding entries, and isomorphisms are isomorphisms of $K$-algebras.

1. (The reals) Let $K = \mathbb{R}$. If $a < 0$ and $b < 0$, then $\operatorname{Quat}_{\mathbb{R}}(a, b) \cong \mathbf{H}$; otherwise $\operatorname{Quat}_{\mathbb{R}}(a, b) \cong M_{2 \times 2}(\mathbb{R})$. A central simple algebra of dimension $4$ over $\mathbb{R}$ is isomorphic to exactly one of $M_{2 \times 2}(\mathbb{R})$ and $\mathbf{H}$.
2. (The Hilbert symbol decides)
   - (i) $\operatorname{Quat}_K(a, b)$ is isomorphic to $M_{2 \times 2}(K)$ if the Hilbert symbol $(a, b)_K$ is $1$, and is a division ring if $(a, b)_K = -1$.
   - (ii) $\operatorname{Quat}_K(a, b) \cong \operatorname{Quat}_K(a', b')$ exactly when $(a, b)_K = (a', b')_K$.
   - (iii) (Exactly two) Up to isomorphism there is exactly one quaternion algebra $D$ over $K$ that is a division ring. A central simple algebra of dimension $4$ over $K$ is isomorphic to exactly one of $M_{2 \times 2}(K)$ and $D$.
   - (iv) (Examples) One may take the following for $D$: $\operatorname{Quat}_K(-1, -1)$ if $K = \mathbb{R}$ or $K = \mathbb{Q}_2$, and $\operatorname{Quat}_K(\varepsilon, p)$ if $p$ is odd and $K = \mathbb{Q}_p$. Here $\varepsilon$ is an integer that is a quadratic nonresidue modulo $p$.
   - (v) (Brauer group) In the Brauer group $\operatorname{Br}(K)$ the set of all classes of quaternion algebras is $\{1, [D]\}$, and it is a subgroup with two elements.
3. (Hasse invariant of the norm form) The following holds.
   $$
   \begin{aligned}
   &\mathsf{s}_K(1, -a, -b, ab) \\
   &\quad = (-1, -1)_K\,(a, b)_K
   \end{aligned}
   $$
4. (Anisotropic forms in four variables) Let $K = \mathbb{Q}_p$ and let $D$ be the division algebra of (2)(iii). A quadratic form $q$ on a vector space of dimension $4$ over $\mathbb{Q}_p$ is anisotropic exactly when $q$ is equivalent to the norm form of $D$. In particular, all anisotropic quadratic forms of dimension $4$ over $\mathbb{Q}_p$ are equivalent to one another.
:::

## 직관

실수 위에서는 나눗셈환인 사원수 대수가 해밀턴의 사원수 하나뿐입니다. 계수 $a$, $b$에서 중요한 것은 부호뿐이고, 둘 다 음수일 때만 나눗셈환이 되기 때문입니다. $p$진수체에서는 부호 대신 힐베르트 기호가 같은 일을 합니다. $\mathbb{Q}_p$에는 제곱을 무시해도 $a$, $b$를 고르는 방법이 여럿 있지만, 그렇게 만든 대수는 두 가지뿐입니다.

왜 하나뿐일까요? $\mathbb{Q}_p$ 위의 비퇴화 이차형식은 차원, 행렬식, 하세 불변량으로 정해집니다. 노름 형식은 차원이 언제나 $4$이고 행렬식이 언제나 제곱이므로 남는 것은 하세 불변량의 부호 하나이고, (3)은 그 부호가 힐베르트 기호만으로 정해진다고 합니다. 그래서 노름 형식이 두 가지, 대수도 두 가지입니다.

(4)는 거꾸로 이차형식에 관한 사실을 대수로 읽은 것입니다. $\mathbb{Q}_p$에서는 변수가 다섯 이상이면 언제나 등방이고, 넷일 때 비등방인 것은 나눗셈대수의 노름 하나뿐입니다. $0$이 되지 않는 까닭이 나눗셈에 있는 셈입니다.

## 증명

:::idea
(3)은 쌍선형성으로 하는 계산이다. (2)의 (ii)는 노름 형식의 차원, 행렬식, 하세 불변량을 견주어 노름 형식의 동치를 얻고, 그것을 대수의 동형으로 옮긴 것이다. (4)는 4차원에서 비등방일 조건을 노름 형식의 불변량과 맞춘 것이다.
:::

:::hint
(3)에서 $(-a, ab)_K(-b, ab)_K$를 하나의 기호로 합친다. $(c, c)_K = (c, -1)_K$이다.
:::

:::hint
(2)의 (ii)에서 두 기호가 모두 $1$이면 두 대수는 무엇인가? 모두 $-1$이면 두 노름 형식의 하세 불변량은 어떤가?
:::

:::proof
$K$의 [[characteristic-of-a-ring|표수]]는 $0$이므로 $2$가 아니다. 따라서 표수가 $2$가 아닌 체에 관한 앞의 항목들을 $K$에 쓸 수 있다.

**3의 증명.** [[hilbert-symbol-is-bilinear-and-nondegenerate|힐베르트 기호의 쌍선형성과 비퇴화성]]의 (1)을 거듭 쓴다. 모든 $c \in K^{\times}$에서 $(1, c)_K = 1$이므로 정의에 의해
$$
\begin{aligned}
&\mathsf{s}_K(1, -a, -b, ab) \\
&\quad = (-a, -b)_K (-a, ab)_K (-b, ab)_K
\end{aligned}
$$
이다. 뒤의 두 인수의 곱은 $((-a)(-b), ab)_K = (ab, ab)_K$이고, 힐베르트 기호의 (6)에 의해 $(ab, -1)_K$와 같다. 또
$$
\begin{aligned}
&(-a, -b)_K \\
&\quad = (-1, -1)_K (-1, b)_K \\
&\qquad \cdot (a, -1)_K (a, b)_K \\
&\quad = (-1, -1)_K (ab, -1)_K (a, b)_K
\end{aligned}
$$
이다. 둘을 곱하면 $(ab, -1)_K^2 = 1$이므로 (3)이 나온다.

**2의 증명.** (i) [[splitting-criterion-for-quaternion-algebras|사원수 대수가 행렬대수일 조건]]의 (1)과 (2)이다.

(ii) $Q = \operatorname{Quat}_K(a, b)$, $Q' = \operatorname{Quat}_K(a', b')$이라 하자. 행렬대수 $M_{2 \times 2}(K)$는 나눗셈환이 아니므로 $(a, b)_K \ne (a', b')_K$이면 (i)에 의해 $Q \not\cong Q'$이다. 두 기호가 모두 $1$이면 (i)에 의해 $Q$와 $Q'$은 모두 $M_{2 \times 2}(K)$와 동형이다. 두 기호가 모두 $-1$이라 하자.

$K = \mathbb{R}$이면 힐베르트 기호의 (7)에 의해 $a$, $b$, $a'$, $b'$은 모두 음수이다. $a = -s^2$, $b = -t^2$인 $s, t \in \mathbb{R}^{\times}$가 있으므로 체 위의 사원수 대수의 (4)의 (ii)에 의해 $Q \cong \operatorname{Quat}_{\mathbb{R}}(-1, -1)$이고, $Q'$도 그렇다.

$K = \mathbb{Q}_p$이면 사원수 대수의 켤레와 노름 형식의 (4)의 (i)에 의해 두 노름 형식은 차원이 $4$인 비퇴화 이차형식이고, 대칭행렬의 행렬식은 $(ab)^2$, $(a'b')^2$이므로 그 비는 제곱이다. (3)에 의해 하세 불변량은 모두 $-(-1, -1)_p$이다. [[classification-over-p-adic-numbers|p진수 위의 이차형식의 분류]]의 (1)에 의해 두 노름 형식은 동치이고, [[isomorphism-of-quaternion-algebras|사원수 대수의 동형과 이차형식의 동치]]의 (1)에 의해 $Q \cong Q'$이다.

(iv) $K$가 $\mathbb{R}$이거나 $\mathbb{Q}_2$이면 $-1$은 $K$에서 제곱이 아니고, $p$가 홀수이면 $\varepsilon$은 $\mathbb{Q}_p$에서 제곱이 아니다. 두 가지 모두 힐베르트 기호의 쌍선형성과 비퇴화성에서 고른 대표의 집합 $R$이 $1$과 함께 $-1$이나 $\varepsilon$을 원소로 갖고, $K^{\times}$의 원소마다 같은 종류의 대표가 하나뿐이라는 데서 나온다. 같은 항목의 (3)의 (i), (iii), (ii)에 의해 차례로 $(-1, -1)_{\mathbb{R}} = -1$, $(-1, -1)_2 = -1$, $(\varepsilon, p)_p = -1$이다. (i)에 의해 적은 대수는 나눗셈환이다.

(iii) (iv)에 의해 나눗셈환인 사원수 대수가 있고, (i)과 (ii)에 의해 그런 것은 모두 동형이다. [[central-simple-algebras-of-dimension-four|4차원 중심 단순 대수]]의 (1)에 의해 $K$ 위의 $4$차원 중심 단순 대수는 사원수 대수이므로, 나눗셈환이면 $D$와, 아니면 (i)에 의해 $M_{2 \times 2}(K)$와 동형이다. $M_{2 \times 2}(K)$는 나눗셈환이 아니므로 둘 가운데 하나와만 동형이다.

(v) (iii)에 의해 사원수 대수의 류는 $[M_{2 \times 2}(K)] = 1$과 $[D]$뿐이다. [[tensor-product-of-quaternion-algebras|사원수 대수의 텐서곱]]의 (3)의 (ii)에 의해 $D$는 $M_{2 \times 2}(K)$와 동형이 아니므로 $[D] \ne 1$이고, $[D]^2 = 1$이다. 따라서 $\{1, [D]\}$는 곱과 역원에 닫혀 있다.

**1의 증명.** 힐베르트 기호의 (7)에 의해 $(a, b)_{\mathbb{R}} = -1$인 것은 정확히 $a < 0$이고 $b < 0$일 때이다. 이때 (2)의 (ii)와 체 위의 사원수 대수의 (5)의 (i)에 의해 $\operatorname{Quat}_{\mathbb{R}}(a, b) \cong \operatorname{Quat}_{\mathbb{R}}(-1, -1) \cong \mathbf{H}$이다. 그렇지 않으면 (2)의 (i)에 의해 $M_{2 \times 2}(\mathbb{R})$와 동형이다. 마지막 문장은 (2)의 (iii)이고, $D = \operatorname{Quat}_{\mathbb{R}}(-1, -1) \cong \mathbf{H}$이다.

**4의 증명.** $D = \operatorname{Quat}_{\mathbb{Q}_p}(a, b)$라 하자. $(a, b)_p = -1$이다. $D$는 나눗셈환이므로 사원수 대수가 행렬대수일 조건의 (1)에 의해 $D$의 노름 형식은 비등방이고, 등방인 이차형식과 나타내는 값의 (1)의 (i)에 의해 그와 동치인 $q$도 비등방이다.

거꾸로 $q$가 $4$차원이고 비등방이라 하자. 등방인 이차형식과 나타내는 값의 (4)에 의해 $q$는 [[nondegenerate-quadratic-form|비퇴화]]이다. $d$가 $q$의 대칭행렬의 행렬식이면 [[isotropy-over-p-adic-numbers-by-invariants|불변량으로 판정하는 p진수 위의 등방]]의 (1)의 (iv)에 의해 $d$는 제곱이고 $\mathsf{s}_p(q) \ne (-1, -1)_p$이다. 값은 $1$이거나 $-1$이므로 $\mathsf{s}_p(q) = -(-1, -1)_p$이다. (3)에 의해 $D$의 노름 형식의 하세 불변량도 $-(-1, -1)_p$이고, 그 대칭행렬의 행렬식 $(ab)^2$도 제곱이다. $p$진수 위의 이차형식의 분류의 (1)에 의해 $q$는 $D$의 노름 형식과 동치이다. 마지막 문장은 동치의 추이성이다.
:::

## 예시와 반례

:::example[$\mathbb{Q}_3$의 나눗셈대수를 여러 이름으로]
법 $3$의 이차비잉여 $\varepsilon = 2$를 쓰면 $D = \operatorname{Quat}_{\mathbb{Q}_3}(2, 3)$입니다. $-1 \equiv 2 \pmod 3$이므로 $\varepsilon = -1$로 두어도 되고, $\operatorname{Quat}_{\mathbb{Q}_3}(-1, 3)$도 $D$와 동형입니다. 체 위의 사원수 대수의 (4)의 (i)에 의해 $\operatorname{Quat}_{\mathbb{Q}_3}(3, 3)$은 $\operatorname{Quat}_{\mathbb{Q}_3}(3, -9)$, 곧 $\operatorname{Quat}_{\mathbb{Q}_3}(3, -1)$과 동형이므로 이것도 $D$입니다.
:::

:::example[$x^2 + y^2 + z^2 + w^2$]
이것은 $\operatorname{Quat}_K(-1, -1)$의 노름 형식입니다. $\mathbb{R}$와 $\mathbb{Q}_2$에서는 $(-1, -1)_K = -1$이므로 비등방입니다. $p$가 홀수이면 $(-1, -1)_p = 1$이므로 $\mathbb{Q}_p$에서 등방입니다. 그래서 $\mathbb{Q}_2$ 위의 $4$차원 비등방 이차형식은 모두 네 제곱의 합과 동치입니다.
:::

:::counterexample[(4)는 실수체에서 거짓이다]
$\mathbb{R}$ 위의 $4$차원 비등방 이차형식에는 $\mathsf{q}[1, 1, 1, 1]$과 $\mathsf{q}[-1, -1, -1, -1]$이 있고, 값의 부호가 다르므로 동치가 아닙니다. 앞의 것만 $\mathbf{H}$의 노름 형식입니다. $\mathbb{Q}_p$에서는 노름 형식을 $c \ne 0$배한 것도 비등방이므로 (4)에 의해 노름 형식 자신과 동치입니다.
:::

:::counterexample[$\mathbb{Q}$에서는 기호가 같아도 대수가 다를 수 있다]
$\operatorname{Quat}_{\mathbb{Q}}(-1, -1)$과 $\operatorname{Quat}_{\mathbb{Q}}(-1, -3)$은 노름 형식이 비등방이므로 모두 나눗셈환이고, 힐베르트 기호 $(-1, -1)_{\mathbb{Q}}$와 $(-1, -3)_{\mathbb{Q}}$는 모두 $-1$입니다. 그런데 $\mathbb{Q}_2$로 확대하면 앞의 것은 나눗셈환이고, $-3 \equiv 1 \pmod 4$라서 $(-1, -3)_2 = 1$이므로 뒤의 것은 행렬대수입니다. 따라서 두 대수는 동형이 아닙니다. (2)의 (ii)는 $\mathbb{R}$와 $\mathbb{Q}_p$에서만 말한 것입니다.
:::

## 확인 질문

:::check[$p$가 홀수이고 $a$, $b$가 $p$로 나누어떨어지지 않는 정수이면 $\operatorname{Quat}_{\mathbb{Q}_p}(a, b)$는?]
$a$와 $b$에서 $p$의 지수가 $0$이므로 힐베르트 기호 $(a, b)_p = 1$이고 행렬대수입니다. 그래서 홀수인 $p$에서 나눗셈환을 만들려면 $p$의 지수가 홀수인 계수가 있어야 합니다.
:::

:::check[$\mathbb{Q}_p$ 위의 사원수 대수 셋을 잡으면 언제나 동형인 둘이 있는가?]
그렇습니다. (2)의 (ii)에 의해 힐베르트 기호의 값은 둘뿐이므로 셋 가운데 둘은 값이 같고, 그 둘은 동형입니다.
:::
