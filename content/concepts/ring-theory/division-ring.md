---
title: 나눗셈환
title_en: Division Rings
aliases: [나눗셈대수, 비가환체, 왼쪽 역원, 오른쪽 역원, 유한차원 나눗셈대수, division ring, skew field, division algebra, left inverse, right inverse]
kind: definition
field: ring-theory
msc: ["16K20"]
level: undergrad
summary: 0 이 아닌 모든 원소가 가역원인 환을 나눗셈환이라 정의한다. 한쪽 역원만 있어도 충분하다는 것, 중심이 체이고 중심화가 다시 나눗셈환인 것, 유한차원 대수에서는 0 이 아닌 두 원소의 곱이 0 이 아니면 나눗셈환인 것, 왼쪽 아이디얼이 둘뿐인 환과 같은 말인 것을 보인다. 사원수의 환이 가환이 아닌 예이다.
requires: [ring, field, center-and-opposite-ring, quaternion, ring-homomorphism, tensor-algebra, linear-maps-over-a-field, basis-extension-over-a-field, degree-of-a-polynomial]
sources:
  - ref: bresar-wedderburn-artin
    loc: "2절 앞부분의 역원과 나눗셈환의 정의, p.1–2; Examples 2.1 (a), (b), p.2; Remark 2.2, p.2–3; Lemma 2.12 의 증명, p.5"
    checked: original
    note: "출처는 왼쪽 역원과 오른쪽 역원이 모두 있으면 같다는 것을 적고, 사원수를 가환이 아닌 나눗셈환의 예로 든다. Examples 2.1 (a)는 나눗셈환의 왼쪽 아이디얼이 자명한 것뿐이라는 것이고, Remark 2.2 는 왼쪽 역원이 없는 a 가 R 과 다른 왼쪽 아이디얼 Ra 를 주고, 그래서 0 이 아닌 진왼쪽 아이디얼이 없는 환은 나눗셈환뿐이라는 것이다. (6)이 이 두 가지이다. Lemma 2.12 의 증명은 환 eRe 의 0 이 아닌 원소마다 왼쪽 역원이 있다는 것에서 모두 가역원임을 이끌어 내며, (2)의 (ii)와 같은 논법이다. 반례 '양쪽 아이디얼이 둘뿐이어도 나눗셈환이 아닐 수 있다'의 환은 Examples 2.1 (b)의 행렬환이고, 행렬단위를 양쪽에 곱하는 계산도 같다."
  - ref: stacks-project-brauer
    loc: "Noncommutative algebras 절의 정의 definition-skew-field, brauer.tex:45–50"
    checked: original
    note: "출처는 같은 대상을 'skew field' 라 부르고 1 ≠ 0 을 정의에 적는다."
  - ref: bresar-shulman-frobenius-theorem
    loc: "1절 끝의 약속과 2절 앞부분, p.2"
    checked: original
    note: "출처는 1 을 갖는 결합 대수를 다루고, 2절에서 범위를 실수체 위의 유한차원 대수로 좁히며, 사원수 대수를 4차원 실 나눗셈대수로 든다. (5)가 이것이다. (4)는 아무 체 위의 유한차원 대수에서 증명한다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Lemma 1.3, p.5"
    checked: original
    note: "출처는 유한차원 대수에서 왼쪽 정칙인 것, 오른쪽 역원을 갖는 것, 가역인 것이 서로 같다는 것을 원소를 곱하는 선형사상의 단사와 전사로 증명한다. (4)와 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$D$가 단위원을 갖는 [[ring|환]]이라 하자(따라서 $1 \ne 0$이다). 가역원, 역원, 체는 [[field|가역원과 체]]의 것이고, 왼쪽 아이디얼, 오른쪽 아이디얼, 중심 $Z(D)$, 중심화 $C_D(S)$, 반대환 $D^{\mathrm{op}}$, $k$-대수와 부분대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다.

**나눗셈환.** $D$가 **나눗셈환**(division ring)인 것은 정확히 $0$이 아닌 $D$의 모든 원소가 $D$의 가역원일 때이다. $k$가 체이고 $k$-대수 $D$가 환으로서 나눗셈환일 때 $D$를 $k$ 위의 **나눗셈대수**(division algebra)라 한다.

**한쪽 역원.** $R$이 단위원을 갖는 환이고 $x \in R$이라 하자. $yx = 1$인 $y \in R$을 $x$의 **왼쪽 역원**, $xz = 1$인 $z \in R$을 $x$의 **오른쪽 역원**이라 한다.

다음이 성립한다.

1. (체) 체는 정확히 가환환인 나눗셈환이다.
2. (한쪽 역원) $R$이 단위원을 갖는 환이라 하자.
   - (i) $x \in R$이 왼쪽 역원 $y$와 오른쪽 역원 $z$를 가지면 $y = z$이고 $x$는 가역원이며 $x^{-1} = y$이다.
   - (ii) $0$이 아닌 $R$의 모든 원소가 왼쪽 역원을 가지면 $R$은 나눗셈환이다. $0$이 아닌 $R$의 모든 원소가 오른쪽 역원을 가져도 그렇다.
3. (물려받는 성질) $D$가 나눗셈환이라 하자.
   - (i) $x, y \in D$이고 $xy = 0$이면 $x = 0$이거나 $y = 0$이다.
   - (ii) $S \subseteq D$이면 $C_D(S)$는 나눗셈환이다. $Z(D)$는 체이고, $D$는 포함 함수를 구조 사상으로 하는 $Z(D)$-대수이다. 더 일반적으로 $K$가 $1 \in K \subseteq Z(D)$인 $D$의 부분환이고 체이면 $D$는 $K$ 위의 나눗셈대수이다.
   - (iii) $D^{\mathrm{op}}$는 나눗셈환이다. $D \cong R$인 환 $R$이 단위원을 가지면 $R$은 나눗셈환이다.
   - (iv) $R$이 단위원을 갖는 환이고 $\varphi : D \to R$이 $\varphi(1) = 1$인 환 준동형이면 $\varphi$는 단사이다.
4. (유한차원 대수) $k$가 체이고 $A$가 유한차원 $k$-대수라 하자. $xy = 0$이고 $x \ne 0$, $y \ne 0$인 $x, y \in A$가 없으면 $A$는 나눗셈환이다. 따라서 $k$ 위의 유한차원 나눗셈대수의 부분대수는 모두 나눗셈환이고, 그 가운데 가환환인 것은 체이다.
5. (사원수) [[quaternion|사원수]]의 환 $\mathbf{H}$는 실수 $t$를 $t\mathbf{1}$로 보내는 함수를 구조 사상으로 하는, $\mathbb{R}$ 위의 $4$차원 나눗셈대수이다. $\mathbf{H}$는 체가 아니고 $Z(\mathbf{H}) = \{t\mathbf{1} : t \in \mathbb{R}\}$이다.
6. (한쪽 아이디얼) 단위원을 갖는 환 $R$에 대하여 다음 셋은 서로 동치이다.
   - (가) $R$은 나눗셈환이다.
   - (나) $R$의 왼쪽 아이디얼은 $\{0\}$과 $R$뿐이다.
   - (다) $R$의 오른쪽 아이디얼은 $\{0\}$과 $R$뿐이다.
:::

:::english
Let $D$ be a ring with identity (so $1 \ne 0$). Units, inverses and fields are those of the entry on units and fields; left ideals, right ideals, the center $Z(D)$, centralizers $C_D(S)$, the opposite ring $D^{\mathrm{op}}$ and the conventions on $k$-algebras and subalgebras are those of the entry on centers and opposite rings.

**Division rings.** $D$ is a **division ring** exactly when every nonzero element of $D$ is a unit of $D$. If $k$ is a field and a $k$-algebra $D$ is a division ring as a ring, $D$ is called a **division algebra** over $k$.

**One-sided inverses.** Let $R$ be a ring with identity and $x \in R$. An element $y \in R$ with $yx = 1$ is a **left inverse** of $x$, and an element $z \in R$ with $xz = 1$ is a **right inverse** of $x$.

The following hold.

1. (Fields) A field is exactly a division ring that is commutative.
2. (One-sided inverses) Let $R$ be a ring with identity.
   - (i) If $x \in R$ has a left inverse $y$ and a right inverse $z$, then $y = z$, $x$ is a unit and $x^{-1} = y$.
   - (ii) If every nonzero element of $R$ has a left inverse, then $R$ is a division ring. The same holds if every nonzero element of $R$ has a right inverse.
3. (Inherited properties) Let $D$ be a division ring.
   - (i) If $x, y \in D$ and $xy = 0$, then $x = 0$ or $y = 0$.
   - (ii) If $S \subseteq D$, then $C_D(S)$ is a division ring. $Z(D)$ is a field, and $D$ is a $Z(D)$-algebra with the inclusion as structure map. More generally, if $K$ is a subring of $D$ with $1 \in K \subseteq Z(D)$ and $K$ is a field, then $D$ is a division algebra over $K$.
   - (iii) $D^{\mathrm{op}}$ is a division ring. If $R$ is a ring with identity and $D \cong R$, then $R$ is a division ring.
   - (iv) If $R$ is a ring with identity and $\varphi : D \to R$ is a ring homomorphism with $\varphi(1) = 1$, then $\varphi$ is injective.
4. (Finite-dimensional algebras) Let $k$ be a field and $A$ a finite-dimensional $k$-algebra. If there are no $x, y \in A$ with $xy = 0$, $x \ne 0$ and $y \ne 0$, then $A$ is a division ring. Hence every subalgebra of a finite-dimensional division algebra over $k$ is a division ring, and the commutative ones are fields.
5. (Quaternions) The ring $\mathbf{H}$ of the entry on quaternions is a $4$-dimensional division algebra over $\mathbb{R}$, with structure map sending a real number $t$ to $t\mathbf{1}$. $\mathbf{H}$ is not a field, and $Z(\mathbf{H}) = \{t\mathbf{1} : t \in \mathbb{R}\}$.
6. (One-sided ideals) For a ring $R$ with identity the following three are equivalent.
   - (a) $R$ is a division ring.
   - (b) The only left ideals of $R$ are $\{0\}$ and $R$.
   - (c) The only right ideals of $R$ are $\{0\}$ and $R$.
:::

## 직관

나눗셈환은 체에서 "곱셈이 가환이다"만 뺀 것입니다. $0$이 아닌 원소로 나눌 수 있으므로 일차방정식 $ax = b$와 $xa = b$를 풀 수 있지만, 두 해 $a^{-1}b$와 $ba^{-1}$은 다를 수 있습니다. 그래서 분수 $\frac{b}{a}$라는 표기는 쓰지 않습니다.

체 위에서 유한차원이면 나눗셈환인지 알아보기가 쉬워집니다. 원소 $a \ne 0$을 왼쪽에 곱하는 것은 유한차원 공간에서 자신으로 가는 선형사상이고, $0$이 아닌 것을 $0$으로 보내지 않으면 단사이므로 전사이기도 합니다. $1$이 그 값으로 나오므로 역원이 생깁니다. 차원이 유한하다는 조건이 없으면 이 논법은 통하지 않습니다(아래 반례).

(6)은 나눗셈환을 원소가 아니라 왼쪽 아이디얼로 알아보게 합니다. $0$이 아닌 원소 $x$로 만든 왼쪽 아이디얼 $Rx$가 $1$을 원소로 가지면 $x$의 왼쪽 역원이 있는 것이기 때문입니다.

## 증명

:::idea
한쪽 역원에 관한 (2)가 바탕이다. $x$의 왼쪽 역원 $y$도 $0$이 아니므로 다시 왼쪽 역원 $w$를 갖고, $w$와 $x$가 $y$의 두 쪽 역원이라 같아진다. (4)는 왼쪽 곱하기가 유한차원 공간의 단사 선형사상이라는 것, (6)은 $Rx$가 왼쪽 아이디얼이라는 것을 쓴다.
:::

:::hint
(2)의 (i)은 $y(xz)$와 $(yx)z$를 견준다.
:::

:::hint
(4)에서 $a \ne 0$을 고정하고, $x$를 $ax$로 보내는 함수의 핵과 상을 본다.
:::

:::proof
**1의 증명.** [[field|체]]는 단위원을 갖는 가환환으로서 $0$이 아닌 모든 원소가 가역원인 것이다. 이것은 가환환인 나눗셈환의 정의이다.

**2의 증명.** (i) $yx = 1$, $xz = 1$이면 $y = y(xz) = (yx)z = z$이다. 따라서 $yx = 1 = xy$이고 $x$는 가역원이며 $x^{-1} = y$이다.

(ii) $0$이 아닌 모든 원소가 왼쪽 역원을 갖는다고 하고 $x \ne 0$이라 하자. $yx = 1$인 $y$가 있고, $1 \ne 0$이므로 $y \ne 0$이다. 따라서 $wy = 1$인 $w$가 있다. $y$는 왼쪽 역원 $w$와 오른쪽 역원 $x$를 가지므로 (i)에 의해 $w = x$이고 $xy = 1$이다. 곧 $x$는 가역원이다. $0$이 아닌 모든 원소가 $R$에서 오른쪽 역원을 가지면 $R^{\mathrm{op}}$에서는 왼쪽 역원을 가지므로 $R^{\mathrm{op}}$가 나눗셈환이고, [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (3)의 (ii)에 의해 $R$과 $R^{\mathrm{op}}$의 가역원이 같으므로 $R$도 나눗셈환이다.

**3의 증명.** (i) $x \ne 0$이면 $y = x^{-1}(xy) = x^{-1}0 = 0$이다.

(ii) 환의 중심과 중심화, 반대환의 (1)의 (i)에 의해 $C_D(S)$는 단위원 $1$을 갖는 환이고, $x \in C_D(S)$가 $0$이 아니면 $x^{-1} \in D$는 같은 항목의 (2)에 의해 $C_D(S)$에 속한다. 따라서 $C_D(S)$는 나눗셈환이다. $Z(D) = C_D(D)$는 가환환인 나눗셈환이므로 (1)에 의해 체이다. $1 \in K \subseteq Z(D)$이고 $K$가 체이면 포함 함수 $K \to D$는 $1$을 $1$로 보내는 환 준동형이고 그 값은 $D$의 모든 원소와 교환되므로 구조 사상이다. $K = Z(D)$로 두면 앞의 문장이다.

(iii) $D$와 $D^{\mathrm{op}}$의 가역원은 같다. $\varphi : D \to R$이 환 동형사상이면 [[ring-homomorphism|환 준동형]]의 (5)에 의해 $\varphi(1) = 1$이고, $y \in R$이 $0$이 아니면 $y = \varphi(x)$인 $x \ne 0$이 있어 $\varphi(x^{-1})y = 1 = y\varphi(x^{-1})$이다.

(iv) $x \ne 0$이면 $\varphi(x)\varphi(x^{-1}) = \varphi(1) = 1 \ne 0$이므로 $\varphi(x) \ne 0$이다. 곧 $\operatorname{Ker} \varphi = \{0\}$이고 환 준동형의 (2)에 의해 $\varphi$는 단사이다.

**4의 증명.** $a \in A$가 $0$이 아니라 하자. 모든 $x \in A$에서 값이 $ax$인 함수 $T : A \to A$는 $a(x + y) = ax + ay$, $a(cx) = c(ax)$($c \in k$, [[tensor-algebra|텐서 대수]]의 (1)의 (i))이므로 $k$-선형사상이다. $ax = 0$이면 가정에 의해 $x = 0$이므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 $T$는 단사이고, $A$가 유한차원이므로 같은 항목의 (6)에 의해 전사이다. 따라서 $ax = 1$인 $x$가 있다. $0$이 아닌 모든 원소가 오른쪽 역원을 가지므로 (2)의 (ii)에 의해 $A$는 나눗셈환이다.

$D$가 $k$ 위의 유한차원 나눗셈대수이고 $B$가 그 부분대수이면, $B$는 $D$의 부분공간이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 유한차원이다. (3)의 (i)에 의해 $B$의 $0$이 아닌 두 원소의 곱은 $0$이 아니므로 앞의 결과에 의해 $B$는 나눗셈환이다. $B$가 가환환이면 (1)에 의해 체이다.

**5의 증명.** [[quaternion|사원수]]의 (2)에 의해 $\mathbf{H}$는 단위원 $\mathbf{1}$을 갖는 환이고 실수배로 $4$차원 벡터공간이다. 실수배는 행렬의 스칼라배이므로 $r \in \mathbb{R}$, $p, q \in \mathbf{H}$이면 $(rp)q = r(pq) = p(rq)$이고, 텐서 대수의 (1)의 (ii)에 의해 $\mathbf{H}$는 $t$를 $t\mathbf{1}$로 보내는 함수를 구조 사상으로 하는 $\mathbb{R}$-대수이다. 사원수의 (6)에 의해 $\mathbf{H}$의 $0$이 아닌 원소는 모두 가역원이고 $\mathbf{H}$는 가환환이 아니므로, $\mathbf{H}$는 나눗셈환이고 체가 아니다. 중심에 관한 문장은 사원수의 (4)의 마지막 문장이다.

**6의 증명.** (가)를 가정하고 $L \ne \{0\}$이 왼쪽 아이디얼이라 하자. $0$이 아닌 $a \in L$이 있고 $1 = a^{-1}a \in L$이다. 따라서 모든 $r \in R$에서 $r = r1 \in L$이고 $L = R$이다. 곧 (나)가 성립한다.

(나)를 가정하고 $x \ne 0$이라 하자. $Rx = \{rx : r \in R\}$은 $rx - sx = (r - s)x$, $s(rx) = (sr)x$이므로 왼쪽 아이디얼이고 $x = 1x \in Rx$이므로 $\{0\}$이 아니다. 따라서 $Rx = R$이고 $yx = 1$인 $y$가 있다. (2)의 (ii)에 의해 (가)가 성립한다.

(가)와 (다)는, $R^{\mathrm{op}}$에 (가)와 (나)의 동치를 쓰면 된다. (3)의 (iii)에 의해 $R$이 나눗셈환인 것과 $R^{\mathrm{op}}$가 나눗셈환인 것이 같고, 환의 중심과 중심화, 반대환의 (3)의 (iii)에 의해 $R^{\mathrm{op}}$의 왼쪽 아이디얼은 $R$의 오른쪽 아이디얼이다.
:::

## 예시와 반례

:::example[사원수 $\mathbf{1} + \mathbf{i} + \mathbf{j}$의 역원]
$q = \mathbf{1} + \mathbf{i} + \mathbf{j}$는 $|q|^2 = 1 + 1 + 1 = 3$이므로 [[quaternion|사원수]]의 (6)에 의해
$$
q^{-1} = \tfrac{1}{3}(\mathbf{1} - \mathbf{i} - \mathbf{j})
$$
입니다. 실제로 $(\mathbf{i} + \mathbf{j})^2 = \mathbf{i}^2 + \mathbf{i}\mathbf{j} + \mathbf{j}\mathbf{i} + \mathbf{j}^2 = -2 \cdot \mathbf{1}$이므로 $q(\mathbf{1} - \mathbf{i} - \mathbf{j}) = \mathbf{1} - (\mathbf{i} + \mathbf{j})^2 = 3 \cdot \mathbf{1}$입니다.

나누는 쪽에 따라 답이 다릅니다. $\mathbf{i}x = \mathbf{j}$의 해는 $x = \mathbf{i}^{-1}\mathbf{j} = -\mathbf{i}\mathbf{j} = -\mathbf{k}$이고, $x\mathbf{i} = \mathbf{j}$의 해는 $x = \mathbf{j}\mathbf{i}^{-1} = -\mathbf{j}\mathbf{i} = \mathbf{k}$입니다.
:::

:::counterexample[차원이 유한하지 않으면 (4)가 거짓일 수 있다]
$k$가 체이면 다항식환 $k[X]$에서 $0$이 아닌 두 다항식의 곱은 $0$이 아닙니다([[degree-of-a-polynomial|다항식의 차수]]의 (6)). 그러나 $Xg = 1$인 $g$는 없습니다. $g \ne 0$이면 $\deg(Xg) = 1 + \deg g \ge 1$이기 때문입니다. 따라서 $k[X]$는 나눗셈환이 아닙니다. $X$를 곱하는 함수 $k[X] \to k[X]$는 단사이지만 전사가 아닙니다.
:::

:::counterexample[양쪽 아이디얼이 둘뿐이어도 나눗셈환이 아닐 수 있다]
환 $M_2(\mathbb{R})$의 $0$이 아닌 양쪽 아이디얼 $I$를 잡고, $I$의 원소 $A$의 $(i, j)$ 성분 $a$가 $0$이 아니라고 하겠습니다. $(p, q)$ 성분만 $1$이고 나머지가 $0$인 행렬을 $E_{p,q}$로 쓰면 $E_{p,i}AE_{j,p} = aE_{p,p}$이므로, 스칼라행렬 $a^{-1}I_2$를 곱하면 $E_{1,1}, E_{2,2} \in I$이고 $I_2 = E_{1,1} + E_{2,2} \in I$입니다. 곧 양쪽 아이디얼은 $\{0\}$과 $M_2(\mathbb{R})$뿐입니다. 그런데 $E_{1,2}E_{1,2} = O$이므로 (3)의 (i)에 의해 $M_2(\mathbb{R})$은 나눗셈환이 아닙니다. (6)에서 "왼쪽"이나 "오른쪽"을 "양쪽"으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[$\mathbf{H}$는 $\mathbb{C}$ 위의 대수인가?]
$a + bi$를 $a\mathbf{1} + b\mathbf{i}$로 보내는 함수는 단사인 환 준동형 $\mathbb{C} \to \mathbf{H}$이지만, 그 값이 $Z(\mathbf{H}) = \{t\mathbf{1} : t \in \mathbb{R}\}$에 들지 않으므로 구조 사상이 아닙니다. 다른 구조 사상도 없습니다. 있다면 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (6)의 (i)에 의해 $\mathbb{C}$에서 $Z(\mathbf{H})$로 가는 환 준동형이고, $i$의 값 $t\mathbf{1}$은 $t^2 = -1$인 실수 $t$를 주어야 합니다.
:::

:::check[유한차원이 아닌 $k$-대수에서 왼쪽 역원이 있는 원소는 가역원인가?]
그렇지 않을 수 있습니다. 모든 항이 실수인 수열의 벡터공간에서 자신으로 가는 선형사상을 생각하면, 앞에 $0$을 붙이는 사상 $s$와 첫 항을 버리는 사상 $t$는 $t \circ s$가 항등함수이지만 $s$는 전사가 아닙니다. 합성을 곱으로 하는 환에서 $s$는 왼쪽 역원 $t$를 갖지만 가역원이 아닙니다. (2)의 (ii)는 $0$이 아닌 원소 모두에 왼쪽 역원이 있을 때의 문장입니다.
:::
