---
title: 유한 확대에서의 분해와 차수
title_en: Splitting by a Finite Extension and the Degree
aliases: [중심 단순 대수를 분해하는 체, 중심 단순 대수의 차수, 분해 정리, 중심 단순 대수의 차원은 제곱수, splitting field of a central simple algebra, degree of a central simple algebra, split algebra]
kind: theorem
field: ring-theory
msc: ["16K20", "16K50"]
level: undergrad
summary: 중심 단순 대수의 스칼라를 적당한 유한 확대로 넓히면 그 체 위의 행렬대수가 된다. 대수적 폐포를 쓰지 않고, 나눗셈대수의 원소의 최소다항식에 근을 하나씩 더하는 귀납으로 증명한다. 따라서 중심 단순 대수의 차원은 제곱수이고, 그 제곱근을 대수의 차수로 정한다.
requires: [field, central-simple-algebra, ring-homomorphism, base-change-of-an-algebra, extension-field, matrix-ring-over-a-ring, algebraically-closed-field, minimal-polynomial-in-a-finite-dimensional-algebra, division-ring, tower-law, tensor-product-of-algebras, simple-ring, quaternion, enveloping-algebra-criterion]
proof: full
sources:
  - ref: stacks-project-brauer
    loc: "Lemma 074M, brauer.tex:449–461; Lemma 074N, brauer.tex:463–473"
    checked: original
    note: "출처는 대수적으로 닫힌 체 위의 중심 단순 대수가 행렬대수라는 것을 먼저 보이고, 대수적 폐포로 확대하여 차원이 제곱수라는 것을 얻는다. 이 항목은 대수적 폐포 대신 유한 확대를 귀납으로 만든다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "1절의 Basic definitions, p.4; Lemma 3.1, Theorem and Definition 3.2, p.7"
    checked: original
    note: "Lemma 3.1 은 대수적으로 닫힌 체 위의 경우이고, 3.2 는 모닉 다항식의 근을 차례로 더한 가환 대수 K 위에서 A 가 행렬대수가 된다는 것과 차수의 정의를 담는다. 출처의 K 는 체가 아니어도 되고, 이 항목의 K 는 체이다. (2)의 차수가 출처의 차수(degree)이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion Algebras and Brauer group, Remark 7.5 c), p.84–85"
    checked: original
    note: "출처는 제곱이 a 인 순사원수를 써서 사원수 나눗셈대수를 이차 확대체 위의 2 × 2 행렬환에 넣는다. 예시 '사원수를 분해하는 체'의 ℍ 와 복소수체는 그 가운데 a = b = −1 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $A$, $B$가 $k$ 위의 [[central-simple-algebra|중심 단순 대수]]라 하자. 중심 나눗셈대수도 그 항목의 것이다. $K$가 체이고 $\eta : k \to K$가 $\eta(1) = 1$인 [[ring-homomorphism|환 준동형]]일 때 스칼라 확대 $A_K$는 [[base-change-of-an-algebra|대수의 스칼라 확대]]의 것이다. 유한 확대와 $[E : F]$는 [[extension-field|확대체]]의 것이고, [[matrix-ring-over-a-ring|환 위의 행렬환]] $M_{d \times d}(K)$는 $K$-대수로 본다.

**분해하는 체.** 체 $K$와 $\eta : k \to K$가 $A$를 **분해한다**(split)는 것은 정확히 $K$-대수로서 $A_K \cong M_{d \times d}(K)$인 자연수 $d$가 있을 때이다. $\eta$가 분명하면 $K$가 $A$를 분해한다고 한다. $k$와 $i_k$가 $A$를 분해하면, 곧 $k$-대수로서 $A \cong M_{d \times d}(k)$인 $d$가 있으면, $A$가 $k$ 위에서 **분해되었다**(split)고 한다.

다음이 성립한다.

1. (유한 확대의 존재) 체 $K$와 $\eta(1) = 1$인 환 준동형 $\eta : k \to K$가 있어, $K$는 $\eta(k)$의 유한 확대이고 $A$를 분해한다.
2. (차수) $\dim_k A = d^2$인 자연수 $d$가 정확히 하나 있다. 이 $d$를 $A$의 **차수**(degree)라 하고 $\deg A$로 쓴다. 체 $K$와 $\eta$가 $A$를 분해하고 $A_K \cong M_{m \times m}(K)$이면 $m = \deg A$이다.
   - (i) $n$이 자연수이면 $\deg M_{n \times n}(A) = n \cdot \deg A$이다. 특히 $A \cong M_{n \times n}(D)$이고 $D$가 중심 나눗셈대수이면 $\deg A = n \cdot \deg D$이다.
   - (ii) $\deg A^{\mathrm{op}} = \deg A$이고 $\deg(A \otimes_k B) = \deg A \cdot \deg B$이다.
   - (iii) 체 $K$와 $\eta(1) = 1$인 환 준동형 $\eta : k \to K$에 대하여 $\deg A_K = \deg A$이다. $\deg A = 1$인 것은 정확히 $A = k$일 때이다.
3. (물려받기) $K$와 $\eta : k \to K$가 $A$를 분해한다고 하자.
   - (i) $K'$이 체이고 $\eta' : K \to K'$이 $\eta'(1) = 1$인 환 준동형이면 $K'$과 $\eta' \circ \eta$는 $A$를 분해한다.
   - (ii) $K$와 $\eta$는 $A^{\mathrm{op}}$를 분해한다. $B$도 분해하면 $A \otimes_k B$를 분해한다.
4. (나눗셈대수로 줄이기) $n$이 자연수이고 $D$가 $k$ 위의 중심 나눗셈대수이며 $A \cong M_{n \times n}(D)$라 하자. $K$와 $\eta$가 $A$를 분해하는 것은 정확히 $D$를 분해할 때이다.
5. (대수적으로 닫힌 체) $K$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $\eta : k \to K$가 $\eta(1) = 1$인 환 준동형이면 $K$와 $\eta$는 $k$ 위의 모든 중심 단순 대수를 분해한다. $k$가 대수적으로 닫힌 체이면 $k$ 위의 모든 중심 단순 대수는 어떤 자연수 $d$에 대하여 $M_{d \times d}(k)$와 동형이다.
:::

:::english
Let $k$ be a field and let $A$, $B$ be central simple algebras over $k$; central division algebras are those of the same entry. If $K$ is a field and $\eta : k \to K$ a ring homomorphism with $\eta(1) = 1$, the base change $A_K$ is that of the entry on base change of an algebra. Finite extensions and $[E : F]$ are those of the entry on extension fields, and the matrix ring $M_{d \times d}(K)$ is regarded as a $K$-algebra.

**Splitting.** A field $K$ with $\eta : k \to K$ **splits** $A$ exactly when there is a natural number $d$ with $A_K \cong M_{d \times d}(K)$ as $K$-algebras. If $\eta$ is clear we say that $K$ splits $A$. If $k$ with $i_k$ splits $A$, that is, if $A \cong M_{d \times d}(k)$ as $k$-algebras for some $d$, we say that $A$ is **split** over $k$.

The following hold.

1. (Existence of a finite extension) There are a field $K$ and a ring homomorphism $\eta : k \to K$ with $\eta(1) = 1$ such that $K$ is a finite extension of $\eta(k)$ and splits $A$.
2. (Degree) There is exactly one natural number $d$ with $\dim_k A = d^2$. It is called the **degree** of $A$ and written $\deg A$. If a field $K$ with $\eta$ splits $A$ and $A_K \cong M_{m \times m}(K)$, then $m = \deg A$.
   - (i) If $n$ is a natural number, then $\deg M_{n \times n}(A) = n \cdot \deg A$. In particular, if $A \cong M_{n \times n}(D)$ with $D$ a central division algebra, then $\deg A = n \cdot \deg D$.
   - (ii) $\deg A^{\mathrm{op}} = \deg A$ and $\deg(A \otimes_k B) = \deg A \cdot \deg B$.
   - (iii) For a field $K$ and a ring homomorphism $\eta : k \to K$ with $\eta(1) = 1$ we have $\deg A_K = \deg A$. We have $\deg A = 1$ exactly when $A = k$.
3. (Inheritance) Let $K$ with $\eta : k \to K$ split $A$.
   - (i) If $K'$ is a field and $\eta' : K \to K'$ a ring homomorphism with $\eta'(1) = 1$, then $K'$ with $\eta' \circ \eta$ splits $A$.
   - (ii) $K$ with $\eta$ splits $A^{\mathrm{op}}$. If it also splits $B$, it splits $A \otimes_k B$.
4. (Reduction to division algebras) Let $n$ be a natural number and $D$ a central division algebra over $k$ with $A \cong M_{n \times n}(D)$. Then $K$ with $\eta$ splits $A$ exactly when it splits $D$.
5. (Algebraically closed fields) If $K$ is an algebraically closed field and $\eta : k \to K$ a ring homomorphism with $\eta(1) = 1$, then $K$ with $\eta$ splits every central simple algebra over $k$. If $k$ is algebraically closed, every central simple algebra over $k$ is isomorphic to $M_{d \times d}(k)$ for some natural number $d$.
:::

## 직관

사원수 전체는 나눗셈대수이지만 복소수로 확대하면 $2 \times 2$ 행렬의 대수가 됩니다. 이 항목은 이것이 특별한 일이 아니라는 것입니다. 어떤 중심 단순 대수든 체를 조금 넓히면 행렬대수가 됩니다. 중심 단순 대수는 넓은 체에서 보면 행렬대수인 것이 좁은 체에서 다른 모습으로 나타난 것입니다.

체를 넓힌 뒤에는 행렬이므로 차원은 $d^2$이고, 스칼라 확대는 차원을 바꾸지 않으므로 처음부터 $\dim_k A = d^2$입니다. $d$는 행렬로 보았을 때의 크기입니다. 다항식의 차수와 같은 기호 $\deg$를 쓰지만 대상이 대수이므로 헷갈리지 않습니다.

체는 한 번에 크게 넓히지 않습니다. 나눗셈대수 $D$에 $k$ 밖의 원소 $a$가 있으면 그 최소다항식의 근을 $k$에 더합니다. 그러면 영인자가 생겨 $D$가 더 작은 나눗셈대수 위의 행렬대수로 바뀌고, 나눗셈대수의 차원이 줄어듭니다. 차원이 $1$이 될 때까지 되풀이합니다.

## 증명

:::idea
중심 나눗셈대수 $D \ne k$에서 $a \in D$, $a \notin k$의 최소다항식 $m_a$로 $K_1 = k[X]/m_ak[X]$를 만든다. $D_{K_1}$에는 영인자가 있으므로 $M_{m \times m}(D')$이고 $m \ge 2$이다. $D'$의 차원은 $D$의 차원보다 작다.
:::

:::hint
귀납 가정은 $k$ 하나가 아니라 모든 체에 대하여 말해 두어야 한다. $D'$은 $k$가 아니라 $K_1$ 위의 대수이기 때문이다.
:::

:::proof
**1의 증명.** 자연수 $N$에 대하여 다음을 $N$에 관한 귀납으로 증명한다. $k$가 아무 체이고 $D$가 $\dim_k D \le N$인 $k$ 위의 중심 나눗셈대수이면, $D$를 분해하는 체 $K$와 $\eta : k \to K$로서 $K$가 $\eta(k)$의 유한 확대인 것이 있다.

$\dim_k D = 1$이면 $D = k$이고 $K = k$, $\eta = i_k$로 충분하다. 특히 $N = 1$일 때 성립한다. $N \ge 2$이고 $N - 1$까지 성립하며 $\dim_k D = N$이라 하자. $D \ne k$이므로 $a \in D$, $a \notin k$를 잡는다. [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 (5)의 (i)과 (2)의 (ii)에 의해 $m_a$는 기약이고 $\deg m_a \ge 2$이다. $K_1 = k[X]/m_ak[X]$와 $\eta_1 : k \to K_1$을 대수의 스칼라 확대의 (5)의 (iii)의 것이라 하자. $K_1$은 $\eta_1(k)$의 유한 확대이고 $D_{K_1}$에는 영인자가 있다. 중심 단순 대수의 (4)의 (iv)와 (1)의 (i)에 의해 자연수 $m$과 $K_1$ 위의 중심 나눗셈대수 $D'$이 있어 $D_{K_1} \cong M_{m \times m}(D')$이다. $m = 1$이면 $D_{K_1}$은 나눗셈환이 되어 영인자가 없으므로([[division-ring|나눗셈환]]의 (3)의 (i)) $m \ge 2$이다. 중심 단순 대수의 (1)의 (ii)에 의해
$$
\begin{aligned}
\dim_k D &= \dim_{K_1} D_{K_1} \\
&= m^2 \dim_{K_1} D'
\end{aligned}
$$
이므로 $\dim_{K_1} D' < N$이다. 귀납 가정을 $K_1$과 $D'$에 쓰면, $D'$을 분해하는 체 $K$와 $\eta_2 : K_1 \to K$로서 $K$가 $\eta_2(K_1)$의 유한 확대인 것이 있다. $D'_K \cong M_{e \times e}(K)$라 하자. $\eta = \eta_2 \circ \eta_1$로 두면 대수의 스칼라 확대의 (2)의 (v)와 (iii), (1)의 (iv)에 의해
$$
\begin{aligned}
D_K &\cong (D_{K_1})_K \cong M_{m \times m}(D')_K \\
&\cong M_{m \times m}(D'_K) \\
&\cong M_{m \times m}(M_{e \times e}(K)) \\
&\cong M_{me \times me}(K)
\end{aligned}
$$
이다. 마지막은 환 위의 행렬환의 (6)의 (i)이다. 확대체의 (5)의 (iii)에 의해 $\eta_2(K_1)$은 $\eta_2(\eta_1(k)) = \eta(k)$의 유한 확대이고, [[tower-law|차수의 곱셈 공식]]의 (2)에 의해 $K$는 $\eta(k)$의 유한 확대이다.

이제 $A \cong M_{n \times n}(D)$라 하고($D$는 중심 나눗셈대수) $D$를 분해하는 $K$, $\eta$를 위와 같이 잡는다. $D_K \cong M_{e \times e}(K)$이면 같은 계산으로 $A_K \cong M_{n \times n}(D_K) \cong M_{ne \times ne}(K)$이다.

**2의 증명.** (1)의 $K$에 대하여 $A_K \cong M_{d \times d}(K)$이면 대수의 스칼라 확대의 (1)의 (i)에 의해 $\dim_k A = \dim_K A_K = d^2$이다. 자연수 $d$는 $d^2$으로 정해지므로 하나뿐이다. $A_K \cong M_{m \times m}(K)$이면 같은 까닭으로 $m^2 = \dim_k A$이므로 $m = \deg A$이다.

(i) $\dim_k M_{n \times n}(A) = n^2 \dim_k A$이고, 중심 단순 대수의 (2)의 (iii)에 의해 $M_{n \times n}(A)$는 중심 단순 대수이다. (ii) 차원이 각각 $\dim_k A$와 $\dim_k A \cdot \dim_k B$이고, 둘 다 중심 단순 대수의 (2)의 (iii)과 (4)의 (iii)에 의해 중심 단순 대수이다. (iii) $\dim_K A_K = \dim_k A$이고 $A_K$는 $K$ 위의 중심 단순 대수이다. $\deg A = 1$이면 $\dim_k A = 1$이고 $k \subseteq A$이므로 $A = k$이다.

**3의 증명.** (i) $A_K \cong M_{d \times d}(K)$이면 대수의 스칼라 확대의 (2)의 (v), (iii)에 의해 $A_{K'} \cong (A_K)_{K'} \cong M_{d \times d}(K)_{K'} \cong M_{d \times d}(K')$이다.

(ii) $(A^{\mathrm{op}})_K = (A_K)^{\mathrm{op}} \cong M_{d \times d}(K)^{\mathrm{op}}$이고, 환 위의 행렬환의 (5)와 (8)에 의해 전치는 $M_{d \times d}(K)^{\mathrm{op}} \cong M_{d \times d}(K)$를 준다. $B_K \cong M_{e \times e}(K)$이면 대수의 스칼라 확대의 (2)의 (i)과 [[tensor-product-of-algebras|체 위의 대수의 텐서곱]]의 (5)의 (ii)에 의해
$$
\begin{aligned}
(A \otimes_k B)_K &\cong A_K \otimes_K B_K \\
&\cong M_{de \times de}(K)
\end{aligned}
$$
이다.

**4의 증명.** $D$를 분해하면 (1)의 증명의 끝에서와 같이 $A$를 분해한다. 거꾸로 $A_K \cong M_{d \times d}(K)$라 하자. 중심 단순 대수의 (4)의 (iv)와 (1)의 (i)에 의해 $D_K \cong M_{e \times e}(E)$인 자연수 $e$와 $K$ 위의 중심 나눗셈대수 $E$가 있다. 그러면 $K$-대수로서 $M_{ne \times ne}(E) \cong M_{n \times n}(D_K) \cong A_K \cong M_{d \times d}(K)$이므로, 중심 단순 대수의 (1)의 (ii)에 의해 $E \cong K$이고 $D_K \cong M_{e \times e}(K)$이다.

**5의 증명.** 앞 문장은 뒤 문장을 $K$ 위의 중심 단순 대수 $A_K$에 쓴 것이다. $k$가 대수적으로 닫힌 체이면 [[simple-ring|단순환]]의 (3)의 (i)에 의해 $A \cong M_{d \times d}(k)$이다.
:::

## 예시와 반례

:::example[사원수를 분해하는 체]
[[quaternion|사원수]] 전체 $\mathbf{H}$는 $\mathbb{R}$ 위의 $4$차원 중심 나눗셈대수이므로 $\deg \mathbf{H} = 2$입니다. (1)의 증명을 $a = \mathbf{i}$로 따라가면 $m_a = X^2 + 1$이고 $K_1 = \mathbb{R}[X]/(X^2 + 1)\mathbb{R}[X]$는 복소수체와 동형입니다. $4 = m^2 \dim_{K_1} D'$이고 $m \ge 2$이므로 $m = 2$, $D' = K_1$이고, 한 번에 끝납니다. $\mathbb{R}$ 자신은 $\mathbf{H}$를 분해하지 않습니다. $\mathbf{H}$에는 영인자가 없지만 $M_{2 \times 2}(\mathbb{R})$에는 있기 때문입니다.
:::

:::example[차수가 소수인 중심 단순 대수]
$\deg A = p$가 소수이면 $A \cong M_{n \times n}(D)$에서 $n \cdot \deg D = p$이므로 $n = 1$이거나 $\deg D = 1$입니다. 곧 $A$는 나눗셈대수이거나 $M_{p \times p}(k)$와 동형입니다. 차수가 $2$인 대수에서 영인자를 하나 찾으면 그것은 $M_{2 \times 2}(k)$입니다.
:::

:::counterexample[중심에 관한 조건을 빼면 차원이 제곱수가 아닐 수 있다]
$\mathbb{C}$는 $\mathbb{R}$ 위의 단순 대수이지만 차원이 $2$입니다. $\mathbb{C}_{\mathbb{C}} \cong \mathbb{C} \times \mathbb{C}$이므로 $\mathbb{C}$로 확대해도 행렬대수가 되지 않습니다. 거꾸로 차원이 제곱수라고 해서 중심 단순 대수인 것도 아닙니다. $k \times k \times k \times k$는 $4$차원이지만 단순환이 아닙니다.
:::

## 확인 질문

:::check[$k$ 위의 $6$차원 중심 단순 대수가 있는가? $9$차원은?]
$6$은 제곱수가 아니므로 (2)에 의해 없습니다. $9$차원은 언제나 있습니다. $M_{3 \times 3}(k)$입니다. $k$가 대수적으로 닫힌 체이면 (5)에 의해 $9$차원 중심 단순 대수는 모두 이것과 동형입니다.
:::

:::check[$K$가 $A \otimes_k B$를 분해하면 $A$와 $B$를 모두 분해하는가?]
그렇지 않을 수 있습니다. $\mathbf{H} \otimes_{\mathbb{R}} \mathbf{H} \cong M_{4 \times 4}(\mathbb{R})$이므로([[enveloping-algebra-criterion|반대환과의 텐서곱에 의한 판정]]의 예) $\mathbb{R}$은 $\mathbf{H} \otimes_{\mathbb{R}} \mathbf{H}$를 분해하지만 $\mathbf{H}$를 분해하지 않습니다.
:::
