---
title: 사원수 대수가 행렬대수일 조건
title_en: When a Quaternion Algebra Is a Matrix Algebra
aliases: [사원수 대수의 분해 판정, 사원수 대수가 나눗셈환일 조건, splitting criterion for quaternion algebras]
kind: theorem
field: ring-theory
msc: ["16K20", "11E04"]
level: undergrad
summary: 사원수 대수는 나눗셈환이거나 2×2 행렬대수이다. 어느 쪽인지는 노름 형식이 0이 아닌 원소에서 0이 되는지, 순사원수로 제한한 세 변수 형식이 그런지, 두 계수의 힐베르트 기호가 1인지로 판정하며 이 조건들은 모두 같다. 유한체 위에서는 언제나 행렬대수이다.
requires: [field, characteristic-of-a-ring, quaternion-algebra, conjugation-and-reduced-norm, matrix-ring-over-a-ring, division-ring, diagonalization-of-quadratic-forms, isotropic-quadratic-form, hilbert-symbol, represented-values-and-isotropy, central-simple-algebra, splitting-by-a-finite-extension, ring-homomorphism, quaternion, order-of-a-finite-field, quadratic-forms-over-finite-fields]
proof: full
sources:
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "5절 Constructive rereading of a proof by Becher, Some results about quaternion algebras, Theorem 5.2 (4), (7)–(9), p.12"
    checked: original
    note: "(1)의 (가), (다), (마)가 같다는 것과 (3)의 (ii)의 진술이 있다. 출처는 힐베르트 기호 대신 원뿔곡선 ax² + by² − z² = 0 의 유리점으로 말하고, a 가 제곱이 아닐 때 a = c² − d²b 라는 조건도 적는다. 이 항목의 (바)는 a 와 b 의 자리를 바꾼 조건이고 a 가 제곱일 때도 쓴다. 출처에는 증명이 없다."
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion Algebras and Brauer group, Lemma 7.7, Remark 7.8, p.85; Lemma 7.12 c), d), p.86"
    checked: original
    note: "노름 형식이 등방인 것이 행렬대수인 것과 같다는 것, 유한체 위에서는 행렬대수뿐이라는 것, (3)의 같은 대수들이 있다. 출처는 나눗셈대수가 아닌 것이 비등방이 아닌 것과 같다는 것을 노름의 곱셈성에서 얻는다. 둘째 확인 질문에서 (a, a) 를 (a, −1) 로 바꾸는 것은 Lemma 7.12 의 d)와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $a, b \in k^{\times}$이며 $Q = \operatorname{Quat}_k(a, b)$라 하자. $Q$는 [[quaternion-algebra|체 위의 사원수 대수]]의 것이고, 노름 $\operatorname{nrd}$는 [[conjugation-and-reduced-norm|사원수 대수의 켤레와 노름 형식]]의 것이다. 행렬대수는 [[matrix-ring-over-a-ring|환 위의 행렬환]], 나눗셈환은 [[division-ring|나눗셈환]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], 등방과 비등방은 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 것이다. 힐베르트 기호 $(a, b)_k$와 $\mathsf{N}_k(a)$는 [[hilbert-symbol|힐베르트 기호]]의 것이다. 다음이 성립한다.

1. (판정) 다음은 서로 동치이다.
   - (가) $k$-대수로서 $Q \cong M_{2 \times 2}(k)$이다.
   - (나) $Q$는 나눗셈환이 아니다.
   - (다) $q \ne 0$이고 $\operatorname{nrd}(q) = 0$인 $q \in Q$가 있다. 곧 $\mathsf{q}[1, -a, -b, ab]$는 등방이다.
   - (라) $\mathsf{q}[-a, -b, ab]$는 등방이다.
   - (마) 힐베르트 기호 $(a, b)_k = 1$이다.
   - (바) $b \in \mathsf{N}_k(a)$이다. 곧 $b = z^2 - ax^2$인 $x, z \in k$가 있다.
2. (둘 가운데 하나) $Q$는 $M_{2 \times 2}(k)$와 동형이거나 $k$ 위의 중심 나눗셈대수이고, 둘이 함께 성립하지는 않는다. $Q$가 나눗셈환인 것은 정확히 힐베르트 기호 $(a, b)_k = -1$일 때이고, 정확히 $\mathsf{q}[-a, -b, ab]$가 비등방일 때이다.
3. (특별한 경우) $k$-대수로서 다음이 성립한다.
   - (i) $\operatorname{Quat}_k(a, -a) \cong M_{2 \times 2}(k)$이다.
   - (ii) $a \ne 1$이면 $\operatorname{Quat}_k(a, 1 - a) \cong M_{2 \times 2}(k)$이다.
4. (제곱근을 넣은 체) $K$가 체이고 $\eta : k \to K$가 $\eta(1) = 1$인 [[ring-homomorphism|환 준동형]]이며 $\eta(a) = s^2$인 $s \in K$가 있으면, $K$와 $\eta$는 $Q$를 [[splitting-by-a-finite-extension|분해한다]].
5. (유한체) $k$가 [[order-of-a-finite-field|유한체]]이면 $k$ 위의 모든 사원수 대수는 $M_{2 \times 2}(k)$와 동형이다.
:::

:::english
Let $k$ be a field of characteristic different from $2$, let $a, b \in k^{\times}$ and $Q = \operatorname{Quat}_k(a, b)$ as in the entry on quaternion algebras over a field. The norm $\operatorname{nrd}$ is that of the entry on conjugation and the norm form. Matrix algebras, division rings, the diagonal forms $\mathsf{q}[a_1, \dots, a_n]$ and the words isotropic and anisotropic are those of the corresponding entries. The Hilbert symbol $(a, b)_k$ and $\mathsf{N}_k(a)$ are those of the entry on the Hilbert symbol. The following hold.

1. (Criterion) The following are equivalent.
   - (a) $Q \cong M_{2 \times 2}(k)$ as $k$-algebras.
   - (b) $Q$ is not a division ring.
   - (c) There is $q \in Q$ with $q \ne 0$ and $\operatorname{nrd}(q) = 0$. That is, $\mathsf{q}[1, -a, -b, ab]$ is isotropic.
   - (d) $\mathsf{q}[-a, -b, ab]$ is isotropic.
   - (e) The Hilbert symbol $(a, b)_k$ is $1$.
   - (f) $b \in \mathsf{N}_k(a)$. That is, there are $x, z \in k$ with $b = z^2 - ax^2$.
2. (One of two) $Q$ is isomorphic to $M_{2 \times 2}(k)$ or is a central division algebra over $k$, and not both. $Q$ is a division ring exactly when the Hilbert symbol $(a, b)_k$ is $-1$, and exactly when $\mathsf{q}[-a, -b, ab]$ is anisotropic.
3. (Special cases) The following hold as $k$-algebras.
   - (i) $\operatorname{Quat}_k(a, -a) \cong M_{2 \times 2}(k)$.
   - (ii) If $a \ne 1$, then $\operatorname{Quat}_k(a, 1 - a) \cong M_{2 \times 2}(k)$.
4. (Fields containing a square root) If $K$ is a field, $\eta : k \to K$ is a ring homomorphism with $\eta(1) = 1$, and $\eta(a) = s^2$ for some $s \in K$, then $K$ with $\eta$ splits $Q$.
5. (Finite fields) If $k$ is a finite field, every quaternion algebra over $k$ is isomorphic to $M_{2 \times 2}(k)$.
:::

## 직관

$4$차원 대수가 나눗셈환이 아니면 $0$이 아닌데 역원이 없는 원소가 있습니다. 사원수 대수에서는 그런 원소가 하나만 있어도 대수 전체가 $2 \times 2$ 행렬대수가 됩니다. 중심 단순 대수는 나눗셈대수 위의 행렬대수이고, $4$차원에서는 행렬의 크기가 $1$이거나 $2$뿐이어서 중간이 없기 때문입니다.

역원이 없다는 것은 노름이 $0$이라는 것입니다. 그래서 물음은 $x^2 - ay^2 - bz^2 + abw^2 = 0$에 $(0, 0, 0, 0)$이 아닌 해가 있는가로 바뀝니다. 더 놀라운 것은 $x = 0$인 해만 찾아도 된다는 점입니다. 행렬대수에는 제곱이 $0$인 행렬이 있고, 그것은 순사원수이기 때문입니다. 변수가 셋인 이 방정식은 힐베르트 기호를 정하는 방정식 $ax^2 + by^2 = z^2$과, 전체에 $-ab$를 곱하고 계수에서 제곱을 떼면 같아집니다.

힐베르트 기호는 방정식에 해가 있는지를 $1$과 $-1$로 적은 것이었습니다. 이제 그 기호는 "$\operatorname{Quat}_k(a, b)$가 나눗셈환인가?"의 답이기도 합니다.

## 증명

:::idea
(가)에서 (라), (다), (나)를 거쳐 (가)로 돌아온다. (가)에서 (라)로 가는 데는 제곱이 $0$인 행렬 $E_{1,2}$를, (나)에서 (가)로 가는 데는 중심 단순 대수의 모양과 차원을 쓴다. (라), (마), (바)는 이차형식의 계산이다.
:::

:::hint
$M_{2 \times 2}(k)$에서 $0$이 아니고 제곱이 $0$인 행렬의 노름은 얼마인가? 그것은 순사원수인가?
:::

:::hint
$Q \cong M_{n \times n}(D)$이면 $4 = n^2 \dim_k D$이다.
:::

:::proof
**1의 증명.** 사원수 대수의 켤레와 노름 형식의 (4)의 (i)과 (iii)에 의해 $\operatorname{nrd}$는 $\mathsf{q}[1, -a, -b, ab]$와, 그것을 순사원수의 공간 $Q_0$으로 제한한 것은 $\mathsf{q}[-a, -b, ab]$와 동치이다. 등방인 이차형식과 나타내는 값의 (1)의 (i)에 의해 등방인지는 동치에서 변하지 않는다. 그래서 (다)의 두 문장은 같고, (라)는 $v \ne 0$이고 $\operatorname{nrd}(v) = 0$인 $v \in Q_0$이 있다는 것과 같다.

(가)⇒(라). $f : M_{2 \times 2}(k) \to Q$가 $k$-대수의 동형사상이고 $v = f(E_{1,2})$라 하자. $E_{1,2} \ne O$이고 $E_{1,2}E_{1,2} = O$이므로 $v \ne 0$, $v^2 = 0$이다. $k$의 $0$이 아닌 원소는 제곱이 $0$이 아니므로 $v \notin k$이다. 사원수 대수의 켤레와 노름 형식의 (3)의 (i)에 의해 $v \in Q_0$이고 $\operatorname{nrd}(v) = -v^2 = 0$이다.

(라)⇒(다). $Q_0 \subseteq Q$이므로 분명하다.

(다)⇒(나). $q \ne 0$이고 $\operatorname{nrd}(q) = 0$이면 사원수 대수의 켤레와 노름 형식의 (2)의 (iii)에 의해 $q$는 가역원이 아니다.

(나)⇒(가). 체 위의 사원수 대수의 (3)에 의해 $Q$는 중심 단순 대수이므로 [[central-simple-algebra|중심 단순 대수]]의 (1)에 의해 자연수 $n$과 $k$ 위의 중심 나눗셈대수 $D$가 있어 $Q \cong M_{n \times n}(D)$이고 $4 = n^2 \dim_k D$이다. $n = 1$이면 환 위의 행렬환의 (1)에 의해 $Q \cong D$이고, 나눗셈환의 (3)의 (iii)에 의해 $Q$가 나눗셈환이 되어 (나)에 어긋난다. 따라서 $n \ge 2$이고, $n^2$이 $4$를 나누므로 $n = 2$, $\dim_k D = 1$이다. $k \subseteq D$이므로 $D = k$이고 $Q \cong M_{2 \times 2}(k)$이다.

(라)와 (마). [[represented-values-and-isotropy|나타내는 값의 판정]]의 (4)를 계수 $-a$, $-b$, $ab$에 쓰면, $\mathsf{q}[-a, -b, ab]$가 등방인 것은 정확히
$$
(a^2b)x^2 + (ab^2)y^2 = z^2
$$
이고 $(x, y, z) \ne (0, 0, 0)$인 $x, y, z \in k$가 있을 때이다. 이것은 힐베르트 기호 $(ba^2, ab^2)_k = 1$이라는 것이고, 힐베르트 기호의 (1)에 의해 $(ba^2, ab^2)_k = (b, a)_k = (a, b)_k$이다.

(마)와 (바). 힐베르트 기호의 (3)의 (ii)이다. $b \ne 0$이므로 $b \in \mathsf{N}_k(a)$인 것은 정확히 $b = z^2 - ax^2$인 $x, z \in k$가 있을 때이다.

**2의 증명.** $Q$가 나눗셈환이 아니면 (1)에 의해 $Q \cong M_{2 \times 2}(k)$이고, 나눗셈환이면 $Q$는 중심 단순 대수이므로 중심 나눗셈대수이다. (1)의 (가)와 (나)가 동치이므로 둘이 함께 성립하지 않는다. 힐베르트 기호의 값은 $1$이거나 $-1$이므로 나머지는 (나), (라), (마)의 부정이다.

**3의 증명.** 힐베르트 기호의 (2)에 의해 $(a, -a)_k = 1$이고, $a \ne 1$이면 $1 - a \in k^{\times}$이고 $(a, 1 - a)_k = 1$이다. (1)을 쓴다.

**4의 증명.** 체 위의 사원수 대수의 (5)의 (ii)에 의해 $Q_K \cong \operatorname{Quat}_K(\eta(a), \eta(b))$이고, $\eta(a)$가 제곱이므로 같은 항목의 (4)의 (iii)에 의해 이것은 $M_{2 \times 2}(K)$와 동형이다.

**5의 증명.** [[quadratic-forms-over-finite-fields|유한체 위의 이차형식]]의 (2)의 (ii)에 의해 $k$ 위의 $3$차원 이차형식은 모두 등방이다. 따라서 (라)가 성립하고, (1)에 의해 모든 $\operatorname{Quat}_k(a, b)$는 $M_{2 \times 2}(k)$와 동형이다. 사원수 대수는 이런 대수와 동형인 것이다.
:::

## 예시와 반례

:::example[$\operatorname{Quat}_{\mathbb{Q}}(2, 7)$은 행렬대수이다]
$7 = 3^2 - 2 \cdot 1^2$이므로 (바)가 $z = 3$, $x = 1$에서 성립합니다. 노름이 $0$인 원소도 바로 보입니다. $q = 3 + i + j$의 노름은 $9 - 2 - 7 = 0$입니다. 그래서 $q\overline{q} = 0$이고, $q$와 $\overline{q} = 3 - i - j$는 $0$이 아니지만 곱하면 $0$이 됩니다.
:::

:::example[$\operatorname{Quat}_{\mathbb{Q}}(-1, 3)$은 나눗셈환이다]
$3 = z^2 + x^2$인 유리수 $x$, $z$가 있다고 하고 분모를 통분하면 $3n^2 = m^2 + r^2$이고 $n \ne 0$인 정수 $m$, $r$, $n$이 있습니다. 그 가운데 $n > 0$이 가장 작은 것을 잡겠습니다. 제곱수를 $3$으로 나눈 나머지는 $0$이나 $1$이므로 $m$과 $r$은 $3$의 배수이고, $3n^2$이 $9$의 배수이므로 $n$도 $3$의 배수입니다. 셋을 $3$으로 나누면 더 작은 $n$이 나와 모순입니다. (바)가 거짓이므로 이 대수는 나눗셈환입니다.

실수로 확대하면 $3$이 제곱이므로 $M_{2 \times 2}(\mathbb{R})$와 동형인 대수가 됩니다. $\operatorname{Quat}_{\mathbb{Q}}(-1, -1)$은 다릅니다. 실수로 확대하면 [[quaternion|실수의 사원수]] $\mathbf{H}$와 동형이고 여전히 나눗셈환입니다.
:::

:::counterexample[4차원 대수는 나눗셈환이 아니어도 행렬대수가 아닐 수 있다]
$\mathbb{R}$의 직곱 $\mathbb{R}^4$는 $(1, 0, 0, 0) \cdot (0, 1, 0, 0) = 0$이므로 나눗셈환이 아니고, 가환환이므로 $M_{2 \times 2}(\mathbb{R})$와 동형도 아닙니다. (나)에서 (가)로 가는 데는 $Q$가 중심 단순 대수라는 것을 썼습니다.
:::

## 확인 질문

:::check[$a$와 $b$가 모두 제곱이 아니면 나눗셈환인가?]
아닙니다. $\operatorname{Quat}_{\mathbb{Q}}(2, 7)$에서 $2$와 $7$은 유리수의 제곱이 아니지만 이 대수는 행렬대수입니다. $\operatorname{Quat}_{\mathbb{Q}}(2, -2)$와 $\operatorname{Quat}_{\mathbb{Q}}(2, -1)$도 (3)에 의해 그렇습니다.
:::

:::check[$\operatorname{Quat}_k(a, a)$가 행렬대수인 것은 언제인가?]
힐베르트 기호의 (6)에 의해 $(a, a)_k = (a, -1)_k$이고 이것은 $(-1, a)_k$와 같습니다. (바)를 $-1$과 $a$에 쓰면, 정확히 $a = z^2 + x^2$인 $x, z \in k$가 있을 때입니다.
:::
