---
title: 환 위에서 정수적인 원소
title_en: Integral Elements over a Ring
aliases: [정수적 원소, 정수적 확대, 유한 확대, 정수적 관계식, integral element, integral extension, finite extension of rings, integral equation]
kind: definition
field: ring-theory
msc: ["13B21", "13B22"]
level: undergrad
summary: 가환환 B 의 원소가 부분환 R 의 원소를 계수로 하는 모닉 다항식의 근이면 R 위에서 정수적이라 한다. 이것은 그 원소를 품는 부분환 가운데 R-가군으로 유한생성인 것이 있다는 것과 같고, 유한 확대는 정수적인 원소 유한 개로 생성된 확대와 같다.
requires: [ring, field, subring, ideal, ring-homomorphism, module, submodule, module-homomorphism, generated-submodule, restriction-of-scalars, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, division-algorithm-for-polynomials, polynomial-ring-in-several-variables, substitution-in-several-variables, product-of-finitely-many-ideals, radical-of-an-ideal, monic-relation-of-an-endomorphism, subfield, extension-field, algebraic-element-and-minimal-polynomial, algebraic-integer, gaussian-integers]
sources:
  - ref: stacks-project-algebra
    loc: "절 Finite and integral ring extensions, Definition 00GI, algebra.tex:7448–7460; Lemma 052I, algebra.tex:7462–7474; Lemma 00GK, algebra.tex:7476–7485; Lemma 00GM, algebra.tex:7487–7507; Lemma 02JJ, algebra.tex:7509–7522; lemma-integral-permanence(태그 02JM), algebra.tex:7716–7727; 절 Finite ring maps, lemma-finite-transitive(태그 00GL), algebra.tex:658–669; 절 Going down for integral over normal, Definition 00H2, algebra.tex:8354–8364; Lemma 00H3, algebra.tex:8372–8403; Lemma 00H4, algebra.tex:8405–8426; Lemma 00H5, algebra.tex:8428–8437"
    checked: original
    note: "출처는 환 준동형 φ : R → S 에 대하여 S 의 원소가 R 위에서 정수적이라는 것을 정한다. 이 항목은 1 을 함께 갖는 부분환 R ⊆ B 만 다루며, 일반의 준동형에서는 R 대신 φ 의 상을 쓰면 된다. (2)의 (라)에서 (가)로 가는 것은 Lemma 052I 이고, 출처도 그 원소를 곱하는 사상에 모닉 관계식을 쓴다. (3)의 (i)은 Lemma 00GK, (ii)는 00GM, (iii)은 02JJ, (iv)는 00GL 이다. (6)의 둘째 문장은 02JM 의 (1)과 견줄 수 있고, 출처는 그 증명을 'Omitted.' 라고 적는다. (4)는 Lemma 00H5 이다. 출처는 IS 의 모든 원소가 'integral over I' 라는 것을 다항식환 R[t] 의 부분환으로 옮겨(00H3, 00H4) 증명하고, 이 항목은 그 원소를 곱하는 사상에 계수가 아이디얼의 거듭제곱에 드는 모닉 관계식을 써서 증명한다. (5)의 두 비교는 두 정의에서 바로 보였다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 작은 환에서 정리를 전수로 셈하고, 출처 메모의 절 이름과 줄을 바로잡았다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$B$가 단위원 $1$을 갖는 [[ring|가환환]]이고 $R$이 $1 \in R$인 $B$의 [[subring|부분환]]이라 하자. 이 설정을 "$R \subseteq B$는 가환환의 확대이다"라고 말한다. $B$는 포함 함수를 따라 [[restriction-of-scalars|스칼라를 제한한]] $R$-[[module|가군]]으로도 보며, 이때 $r \in R$과 $b \in B$의 스칼라배는 곱 $rb$이다. 다항식환은 [[polynomial-ring|다항식환]]과 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 것, 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것, 대입한 값은 [[evaluation-homomorphism|대입 준동형]]과 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다. 유한생성 가군은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다.

**생성한 부분환.** $n$이 $0$ 이상인 정수이고 $b = (b_1, \dots, b_n) \in B^n$일 때
$$
\begin{aligned}
&R[b_1, \dots, b_n] \\
&\quad = \{f(b) : f \in R[X_1, \dots, X_n]\}
\end{aligned}
$$
으로 쓴다.

**정수적.** $b \in B$가 **$R$ 위에서 정수적**(integral over $R$)인 것은 정확히 $f(b) = 0$인 모닉 다항식 $f \in R[X]$가 있을 때이다. 곧 정수 $D \ge 1$과 $a_0, \dots, a_{D-1} \in R$이 있어
$$
b^D + \sum_{e=0}^{D-1} a_e b^e = 0
$$
일 때이다($1 \ne 0$이므로 차수가 $0$인 모닉 다항식 $1$은 근을 갖지 않는다). 이런 식을 $b$의 $R$ 위의 **정수적 관계식**(integral equation)이라 한다. $B$의 모든 원소가 $R$ 위에서 정수적이면 $B$는 $R$의 **정수적 확대**(integral extension)라 하고, $B$가 $R$-가군으로 유한생성이면 $B$는 $R$의 **유한 확대**(finite extension)라 한다.

다음이 성립한다. 아래에서 $R \subseteq B$는 가환환의 확대이고 $b, b_1, \dots, b_n \in B$이다.

1. (생성한 부분환) $R[b_1, \dots, b_n]$은 $R$을 포함하고 $b_1, \dots, b_n$을 원소로 갖는 $B$의 부분환이고, $R$을 포함하고 $b_1, \dots, b_n$을 원소로 갖는 $B$의 모든 부분환에 포함된다. $n = 0$이면 $R$이다. $n \ge 1$이면 $R[b_1, \dots, b_n] = C[b_n]$이다. 여기서 $C = R[b_1, \dots, b_{n-1}]$이다. 또 $R[b] = \{f(b) : f \in R[X]\}$이다.
2. (판정) 다음은 서로 같다.
   - (가) $b$는 $R$ 위에서 정수적이다.
   - (나) $R[b]$는 유한생성 $R$-가군이다.
   - (다) $R \subseteq C$, $b \in C$이고 $R$-가군으로 유한생성인 $B$의 부분환 $C$가 있다.
   - (라) $1 \in M$이고 모든 $x \in M$에서 $bx \in M$인, $B$의 유한생성 $R$-[[submodule|부분가군]] $M$이 있다.
3. (유한 확대와 정수적 확대)
   - (i) 유한 확대는 정수적 확대이다.
   - (ii) $b_1, \dots, b_n$이 모두 $R$ 위에서 정수적이면 $R[b_1, \dots, b_n]$은 $R$의 유한 확대이고, 따라서 정수적 확대이다.
   - (iii) $B$가 $R$의 유한 확대인 것은 정확히, $R$ 위에서 정수적인 유한 개의 원소 $b_1, \dots, b_n$($n \ge 0$)이 있어 $B = R[b_1, \dots, b_n]$일 때이다.
   - (iv) $C$가 $1 \in C$인 부분환으로 $R \subseteq C \subseteq B$이고, $C$가 $R$의 유한 확대이고 $B$가 $C$의 유한 확대이면, $B$는 $R$의 유한 확대이다.
4. (아이디얼에 든 계수) $B$가 $R$의 정수적 확대이고 $I$가 $R$의 [[ideal|아이디얼]]이라 하자. [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 $IB$는 $B$의 아이디얼이다. $b \in IB$이면 정수 $D \ge 1$과, $0 \le e \le D - 1$인 정수 $e$마다 $a_e \in I^{D-e}$가 있어 $b^D + \sum_{e=0}^{D-1} a_e b^e = 0$이다. 특히 $IB \cap R \subseteq \operatorname{rad} I$이다([[radical-of-an-ideal|아이디얼의 근기]]).
5. (이미 배운 개념과의 관계)
   - (i) $R$의 모든 원소는 $R$ 위에서 정수적이다.
   - (ii) $B = E$가 [[field|체]]이고 $R = F$가 그 [[subfield|부분체]]이면, $b$가 $F$ 위에서 정수적인 것은 정확히 $F$ 위에서 [[algebraic-element-and-minimal-polynomial|대수적]]일 때이고, $E$가 $F$의 유한 확대라는 것은 [[extension-field|확대체]]의 유한 확대와 같은 뜻이다.
   - (iii) $B = \mathbb{C}$이고 $R = \iota(\mathbb{Z})$이면, 복소수가 $\iota(\mathbb{Z})$ 위에서 정수적인 것은 정확히 [[algebraic-integer|대수적 정수]]일 때이다.
6. (준동형으로 옮기기) $R' \subseteq B'$도 가환환의 확대이고 $\theta : B \to B'$이 $\theta(1) = 1$, $\theta(R) \subseteq R'$인 [[ring-homomorphism|환 준동형]]이라 하자. $b$가 $R$ 위에서 정수적이면 $\theta(b)$는 $R'$ 위에서 정수적이다. 특히 $C$가 $R \subseteq C \subseteq B$인 부분환이고 $b$가 $R$ 위에서 정수적이면 $b$는 $C$ 위에서도 정수적이다.
:::

:::english
Let $B$ be a commutative ring with unity $1$ and let $R$ be a subring of $B$ with $1 \in R$. We express this setting by saying "$R \subseteq B$ is an extension of commutative rings". We also view $B$ as an $R$-module by restriction of scalars along the inclusion; the scalar multiple of $b \in B$ by $r \in R$ is then the product $rb$. Polynomial rings, monic polynomials, values of polynomials and finitely generated modules are as in the corresponding items.

**Generated subrings.** For an integer $n \ge 0$ and $b = (b_1, \dots, b_n) \in B^n$ we write
$$
\begin{aligned}
&R[b_1, \dots, b_n] \\
&\quad = \{f(b) : f \in R[X_1, \dots, X_n]\}.
\end{aligned}
$$

**Integral.** An element $b \in B$ is **integral over $R$** exactly when there is a monic polynomial $f \in R[X]$ with $f(b) = 0$, that is, when there are an integer $D \ge 1$ and $a_0, \dots, a_{D-1} \in R$ with
$$
b^D + \sum_{e=0}^{D-1} a_e b^e = 0
$$
(since $1 \ne 0$, the monic polynomial $1$ of degree $0$ has no root). Such an equation is called an **integral equation** of $b$ over $R$. If every element of $B$ is integral over $R$, then $B$ is called an **integral extension** of $R$, and if $B$ is finitely generated as an $R$-module, then $B$ is called a **finite extension** of $R$.

The following hold. Below, $R \subseteq B$ is an extension of commutative rings and $b, b_1, \dots, b_n \in B$.

1. (Generated subrings) $R[b_1, \dots, b_n]$ is a subring of $B$ containing $R$ and the elements $b_1, \dots, b_n$, and it is contained in every subring of $B$ containing $R$ and $b_1, \dots, b_n$. If $n = 0$ it is $R$. If $n \ge 1$, then $R[b_1, \dots, b_n] = C[b_n]$, where $C = R[b_1, \dots, b_{n-1}]$. Moreover $R[b] = \{f(b) : f \in R[X]\}$.
2. (Criteria) The following are equivalent.
   - (a) $b$ is integral over $R$.
   - (b) $R[b]$ is a finitely generated $R$-module.
   - (c) There is a subring $C$ of $B$ with $R \subseteq C$ and $b \in C$ that is finitely generated as an $R$-module.
   - (d) There is a finitely generated $R$-submodule $M$ of $B$ with $1 \in M$ and $bx \in M$ for all $x \in M$.
3. (Finite and integral extensions)
   - (i) A finite extension is an integral extension.
   - (ii) If $b_1, \dots, b_n$ are all integral over $R$, then $R[b_1, \dots, b_n]$ is a finite extension of $R$, hence an integral extension.
   - (iii) $B$ is a finite extension of $R$ exactly when there are finitely many elements $b_1, \dots, b_n$ ($n \ge 0$) integral over $R$ with $B = R[b_1, \dots, b_n]$.
   - (iv) If $C$ is a subring with $1 \in C$ and $R \subseteq C \subseteq B$, $C$ is a finite extension of $R$ and $B$ is a finite extension of $C$, then $B$ is a finite extension of $R$.
4. (Coefficients in an ideal) Let $B$ be an integral extension of $R$ and let $I$ be an ideal of $R$. Then $IB$, as in the monic relation of an endomorphism, is an ideal of $B$. If $b \in IB$, there are an integer $D \ge 1$ and, for each integer $e$ with $0 \le e \le D - 1$, an element $a_e \in I^{D-e}$ with $b^D + \sum_{e=0}^{D-1} a_e b^e = 0$. In particular $IB \cap R \subseteq \operatorname{rad} I$.
5. (Relation to known notions)
   - (i) Every element of $R$ is integral over $R$.
   - (ii) If $B = E$ is a field and $R = F$ is a subfield of it, then $b$ is integral over $F$ exactly when it is algebraic over $F$, and $E$ being a finite extension of $F$ means the same as in extension fields.
   - (iii) If $B = \mathbb{C}$ and $R = \iota(\mathbb{Z})$, then a complex number is integral over $\iota(\mathbb{Z})$ exactly when it is an algebraic integer.
6. (Transport by homomorphisms) Let $R' \subseteq B'$ also be an extension of commutative rings and let $\theta : B \to B'$ be a ring homomorphism with $\theta(1) = 1$ and $\theta(R) \subseteq R'$. If $b$ is integral over $R$, then $\theta(b)$ is integral over $R'$. In particular, if $C$ is a subring with $R \subseteq C \subseteq B$ and $b$ is integral over $R$, then $b$ is also integral over $C$.
:::

## 직관

체의 확대에서는 어떤 원소가 $F$ 위의 영이 아닌 다항식의 근인지를 물었습니다. 체에서는 최고차계수로 나눌 수 있으므로 모닉인지 아닌지가 문제되지 않습니다. 환 $R$에서는 나눌 수 없으므로 모닉이라는 조건이 뜻을 갖습니다. $\frac{1}{2}$은 $2X - 1$의 근이지만 정수 계수의 모닉 다항식의 근은 아닙니다.

모닉이라는 조건이 하는 일은 높은 거듭제곱을 낮추는 것입니다. $b^D$를 $1, b, \dots, b^{D-1}$로 쓸 수 있으면 $b^{D+1}$과 그 뒤의 거듭제곱도 모두 그렇게 쓸 수 있고, $R[b]$는 유한 개의 원소로 생성된 $R$-가군이 됩니다. 거꾸로 (2)는 그런 유한한 그릇이 있으면 모닉 관계식이 있다고 말합니다. $b$를 곱하는 일이 그릇을 벗어나지 않으므로 [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]을 쓸 수 있습니다.

그릇으로 바꾸어 생각하면 다루기가 쉬워집니다. 두 정수적인 원소의 합이 만족하는 다항식을 직접 찾기는 번거롭지만, 두 원소를 함께 담은 유한한 그릇은 (3)에서 바로 얻습니다.

(4)는 관계식의 계수에 관한 더 자세한 정보입니다. $b$가 $I$의 원소들로 만든 $IB$에 들면, $b$를 한 번 곱할 때마다 $I$의 원소가 하나씩 따라 나오므로 계수 $a_e$가 $I$의 $D - e$제곱에 듭니다.

:::remark[(1)–(6)의 증명]
**1.** 여러 변수의 대입 준동형의 (4)를 포함 함수 $R \to B$에 쓰면, $f$를 $f(b)$로 보내는 함수 $R[X_1, \dots, X_n] \to B$는 $1$을 $1$로 보내는 환 준동형이고 그 상이 $R[b_1, \dots, b_n]$이다. 따라서 이것은 부분환이고, 상수 다항식과 $X_k$의 상인 $R$의 원소와 $b_k$를 품는다. $C_1$이 $R$과 $b_1, \dots, b_n$을 품는 부분환이면 $f(b) = \sum_{\alpha \in \operatorname{supp} f} \operatorname{coef}_\alpha(f)\, b^\alpha \in C_1$이다. $n = 0$이면 $f(b)$는 상수항이다. $C[b_n]$은 $R$과 모든 $b_k$를 품으므로 $R[b_1, \dots, b_n]$을 포함하고, $R[b_1, \dots, b_n]$은 $C$와 $b_n$을 품으므로 $C[b_n]$을 포함한다. $\{f(b) : f \in R[X]\}$도 대입 준동형의 (6)에 의해 $R$과 $b$를 품는 부분환이고, 그 원소는 $R$과 $b$를 품는 모든 부분환에 속하므로 $R[b]$와 같다.

**6.** $f \in R[X]$가 모닉이고 $f(b) = 0$이면, $b^D + \sum a_e b^e = 0$에 $\theta$를 적용한 $\theta(b)^D + \sum \theta(a_e)\theta(b)^e = 0$이 $R'$ 위의 정수적 관계식이다. 마지막 문장은 $\theta$가 $B$의 항등함수이고 $R' = C$인 경우이다.

**2.** (가) ⇒ (나): $f \in R[X]$가 차수 $D \ge 1$인 모닉 다항식이고 $f(b) = 0$이라 하자. $g \in R[X]$이면 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (1)에 의해 $g = fq + r$이고, $r = 0$이거나 $\deg r \le D - 1$이다. $g(b) = r(b)$이므로 $R[b]$는 $1, b, \dots, b^{D-1}$로 생성된다. (나) ⇒ (다): $C = R[b]$로 둔다. (다) ⇒ (라): $M = C$로 둔다.

(라) ⇒ (가): $\varphi(x) = bx$인 $\varphi : M \to M$은 $R$-[[module-homomorphism|준동형]]이다. 자기준동형의 모닉 관계식의 (2)를 $I = R$에 쓰면 $D \ge 1$과 $a_0, \dots, a_{D-1} \in R$이 있어 모든 $x \in M$에서 $b^Dx + \sum_{e=0}^{D-1} a_e b^e x = 0$이다. $x = 1$로 둔다.

**3.** (iv) $c_1, \dots, c_m$이 $R$-가군 $C$를, $d_1, \dots, d_n$이 $C$-가군 $B$를 생성한다고 하자. $B$의 원소는 $\sum_j y_j d_j$($y_j \in C$)이고 $y_j = \sum_i r_{i,j} c_i$이므로, $B$는 $mn$개의 원소 $c_i d_j$로 생성되는 $R$-가군이다.

(i) $B$가 유한 확대이면 모든 $b \in B$에서 $C = B$가 (2)의 (다)를 만족한다.

(ii) $n$에 대한 귀납법이다. $n = 0$이면 $R$은 $1$로 생성된다. $C = R[b_1, \dots, b_{n-1}]$이 $R$의 유한 확대라 하자. (6)에 의해 $b_n$은 $C$ 위에서 정수적이므로 (2)에 의해 $C[b_n]$은 $C$의 유한 확대이고, (iv)에 의해 $R$의 유한 확대이다. (1)에 의해 $C[b_n] = R[b_1, \dots, b_n]$이다. 정수적 확대라는 것은 (i)이다.

(iii) $B$가 $R$-가군으로 $b_1, \dots, b_n$으로 생성되면 $B = R[b_1, \dots, b_n]$이고 (i)에 의해 모든 $b_k$가 정수적이다. 거꾸로는 (ii)이다.

**4.** $IB$는 $\sum_{k=1}^{n} a_k b_k$($a_k \in I$, $b_k \in B$) 전체이므로 $B$의 원소를 곱해도 닫혀 있고 $B$의 아이디얼이다. $b = \sum_{k=1}^{n} a_k b_k$라 하고 $C = R[b_1, \dots, b_n]$으로 두면 (3)의 (ii)에 의해 $C$는 유한생성 $R$-가군이고 $b \in C$이다. $x \in C$이면 $bx = \sum_{k=1}^{n} a_k (b_k x) \in IC$이다. 따라서 $\varphi(x) = bx$인 $\varphi : C \to C$는 $\varphi(C) \subseteq IC$인 $R$-준동형이고, 자기준동형의 모닉 관계식의 (2)에서 $x = 1$로 두면 원하는 식을 얻는다. $b \in R$이면, 모든 $e \le D - 1$에서 $a_e \in I^{D-e} \subseteq I$이므로([[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (6)의 (ii)) $b^D = -\sum_{e=0}^{D-1} a_e b^e \in I$이고 $b \in \operatorname{rad} I$이다.

**5.** (i) $r \in R$은 $X - r$의 근이다. (ii) 모닉 다항식은 영이 아니므로 정수적이면 대수적이다. $f(b) = 0$인 영이 아닌 $f \in F[X]$의 최고차계수가 $c$이면 $c^{-1}f$는 모닉이고 $b$를 근으로 갖는다. 유한생성 $F$-가군 $E$는 유한차원 벡터공간이다([[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (5)의 (ii)). (iii) $\iota : \mathbb{Z} \to \iota(\mathbb{Z})$는 환 동형사상이므로 계수 사상은 $\mathbb{Z}[X]$의 모닉 다항식 $f$를 $\iota(\mathbb{Z})[X]$의 모닉 다항식 $f^{\iota}$로 보내고, $\iota(\mathbb{Z})[X]$의 모닉 다항식은 모두 이렇게 얻는다(대입 준동형의 (3)의 (i), (ii)).
:::

## 예시와 반례

:::example[두 제곱근의 합의 정수적 관계식]
$\mathbb{C}$에서 $u^2 = 2$, $v^2 = 3$인 $u$, $v$를 잡고 $b = u + v$라 합시다. $b^2 = 5 + 2uv$이고 $(b^2 - 5)^2 = 4 \cdot 2 \cdot 3 = 24$이므로 $b^4 - 10b^2 + 1 = 0$입니다. 따라서 $b$는 $\iota(\mathbb{Z})$ 위에서 정수적입니다.

(2)로 보면 식을 찾지 않아도 됩니다. $1, u, v, uv$로 생성된 $\iota(\mathbb{Z})$-가군은 $1$을 품고, $u$나 $v$를 곱해도 자기 안으로 갑니다. 그러므로 $b$를 곱해도 그렇고, (라)가 성립합니다.
:::

:::example[계수가 아이디얼의 거듭제곱에 드는 관계식]
$R = \iota(\mathbb{Z})$, $B = \mathbb{Z}[i]$([[gaussian-integers|가우스 정수]])이고 $I = 2R$이라 합시다. $i^2 + 1 = 0$이므로 $B = R[i]$는 유한 확대입니다. $b = 2 + 2i \in IB$이면 $(b - 2)^2 = -4$에서 $b^2 - 4b + 8 = 0$을 얻습니다. $b$의 계수 $-4$는 $I$에, 상수항 $8$은 $I^2 = 4R$에 듭니다. (4)에서 $D = 2$인 경우입니다.
:::

:::counterexample[모닉이 아닌 다항식의 근 1/2]
$\frac{1}{2} \in \mathbb{C}$은 $2X - 1$의 근이지만 $\iota(\mathbb{Z})$ 위에서 정수적이 아닙니다. 정수 $a_e$에 대하여 $\bigl(\frac{1}{2}\bigr)^D + \sum_{e=0}^{D-1} a_e \bigl(\frac{1}{2}\bigr)^e = 0$이면, 양변에 $2^D$을 곱하여 $1 + \sum_{e=0}^{D-1} a_e 2^{D-e} = 0$을 얻습니다. $D - e \ge 1$이므로 합은 짝수이고, 홀수 $1$에 더해 $0$이 될 수 없습니다.
:::

:::counterexample[원소 하나로 생성되지만 유한 확대가 아닌 경우]
$F$가 체이고 $B = F[X]$, $R$이 상수 다항식 전체라 합시다. $B = R[X]$는 원소 $X$ 하나를 붙여 생성한 부분환입니다(여기서 대괄호는 (1)의 뜻입니다). 그러나 $X^D + \sum_{e=0}^{D-1} a_e X^e$은 $D$차 계수가 $1$이라 $0$이 아니므로 $X$는 $R$ 위에서 정수적이 아니고, (3)의 (i)에 의해 $B$는 $R$의 유한 확대가 아닙니다. 환으로 유한 개의 원소로 생성되는 것과 가군으로 유한생성인 것은 다릅니다.
:::

## 확인 질문

:::check[복소수 (1 + √5)/2 는 정수를 옮긴 환 위에서 정수적인가?]
그렇습니다. $b = \frac{1 + \sqrt{5}}{2}$이면 $(2b - 1)^2 = 5$에서 $4b^2 - 4b - 4 = 0$이고, $b^2 - b - 1 = 0$입니다. 분모에 $2$가 있어 보여도 모닉 관계식을 가질 수 있습니다.
:::

:::check[b 가 R 위에서 정수적이고 B 의 가역원이면 b⁻¹ 도 R 위에서 정수적인가?]
아닐 수 있습니다. $R = \iota(\mathbb{Z})$, $B = \mathbb{C}$에서 $2$는 정수적이지만 $\frac{1}{2}$은 위의 반례처럼 정수적이 아닙니다. 한편 $b^{-1} \in R[b]$이면 (3)의 (ii)에 의해 $b^{-1}$도 정수적입니다.
:::
