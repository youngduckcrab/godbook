---
title: 나눗셈대수의 극대 부분체
title_en: Maximal Subfields
aliases: [극대 부분체, 중심 단순 대수의 부분체, 부분체에 의한 분해, maximal subfield, self-centralizing subfield]
kind: theorem
field: ring-theory
msc: ["16K20"]
level: undergrad
summary: 중심 단순 대수의 부분체의 차수는 대수의 차수를 나누고, 두 차수가 같은 것은 부분체의 중심화가 자신뿐일 때이다. 그런 부분체는 대수를 행렬대수로 분해한다. 나눗셈대수에는 그런 부분체가 언제나 있고, 그것은 더 큰 부분체가 없는 부분체와 같은 것이다.
requires: [field, center-and-opposite-ring, central-simple-algebra, splitting-by-a-finite-extension, centralizer-theorem, simple-ring, division-ring, extension-field, minimal-polynomial-in-a-finite-dimensional-algebra, modules-over-a-division-ring, base-change-of-an-algebra, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, linear-maps-over-a-field, skolem-noether-theorem, quaternion, algebraically-closed-field]
proof: full
sources:
  - ref: stacks-project-brauer
    loc: "Lemma 074V, brauer.tex:582–597; Lemma 074W, brauer.tex:599–612; Theorem 074Z의 증명의 앞부분, brauer.tex:646–659; Lemma 0750, brauer.tex:678–687"
    checked: original
    note: "Lemma 074V 가 (1)의 (ii)의 동치이고, Lemma 074W 가 나눗셈대수의 극대 부분체의 차수에 관한 것이다. 출처는 A ⊗ k' 을 End_k(A) 안의 중심화로 보아 k' 이 A 를 분해한다는 것을 얻고, 이 항목의 (2)는 곱셈으로 만든 준동형이 단사라는 것과 차원으로 증명한다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Lemma 5.3, p.12"
    checked: original
    note: "출처는 4차원 중심 대수의 k 밖의 원소가 2차원 가환 부분대수를 생성한다는 것을 차원의 나누어떨어짐으로 얻는다. (3)의 (iii)에서 차수가 2 인 경우와 맞닿아 있다."
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion Algebras and Brauer group, Remark 7.5 c), p.84–85"
    checked: original
    note: "출처는 사원수 나눗셈대수를 이차 확대체 위의 행렬환에 넣는 두 행렬을 적는다. 예시 가운데 𝐇 의 분해를 행렬로 보는 것의 두 행렬은 거기에서 a = b = −1 로 둔 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $A$가 $k$ 위의 [[central-simple-algebra|중심 단순 대수]]라 하자. 차수 $\deg A$와 분해하는 체는 [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 것이고, $\dim_k A = (\deg A)^2$이다. 중심화 $C_A(\cdot)$와 부분대수는 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다.

**부분체.** $A$의 부분대수 $K$가 체일 때 $K$를 $A$의 **부분체**라 한다. $K$는 $k$의 [[extension-field|유한 확대]]이고 $[K : k] = \dim_k K$이다. $k$를 품지 않는 체는 여기서 다루지 않는다.

다음이 성립한다. (1)과 (2)에서 $K$는 $A$의 부분체이다.

1. (차수)
   - (i) $C_A(K)$는 포함 함수를 구조 사상으로 하여 $K$ 위의 중심 단순 대수이고
     $$
     \begin{aligned}
     &[K : k] \cdot \deg C_A(K) \\
     &\quad = \deg A
     \end{aligned}
     $$
     이다. 여기서 $\deg C_A(K)$는 $K$ 위의 차수이다. 따라서 $[K : k]$는 $\deg A$를 나눈다.
   - (ii) 다음은 서로 동치이다. (가) $[K : k] = \deg A$이다. (나) $C_A(K) = K$이다. (다) $K \subseteq R$이고 $K \ne R$인, $A$의 가환 부분대수 $R$이 없다.
2. (분해) $[K : k] = \deg A = n$이면 $K$와 포함 함수 $k \to K$는 $A$를 분해한다. 곧 $K$-대수로서 $A_K \cong M_{n \times n}(K)$이다.
3. (나눗셈대수) $D$가 $k$ 위의 중심 나눗셈대수이고 $d = \deg D$라 하자. $D$의 부분체 $K$가 $D$의 **극대 부분체**(maximal subfield)인 것은 정확히 $K \subseteq K'$이고 $K \ne K'$인 $D$의 부분체 $K'$이 없을 때이다.
   - (i) $D$의 부분체 $K$가 극대 부분체인 것은 정확히 $[K : k] = d$일 때이고, 또 정확히 $C_D(K) = K$일 때이다. 따라서 극대 부분체는 모두 $D$를 분해한다.
   - (ii) $D$의 모든 부분체는 어떤 극대 부분체에 포함된다. 특히 $D$에는 극대 부분체가 있다.
   - (iii) $d$가 소수이고 $z \in D$가 $k$에 속하지 않으면, $k[z]$는 $D$의 극대 부분체이고 $[k[z] : k] = d$이며 $C_D(z) = k[z]$이다.
:::

:::english
Let $A$ be a central simple algebra over a field $k$. A *subfield* of $A$ means a subalgebra that is a field.

1. If $K$ is a subfield of $A$, then $C_A(K)$ is central simple over $K$ and $[K:k] \cdot \deg C_A(K) = \deg A$. Moreover $[K:k] = \deg A$ if and only if $C_A(K) = K$, if and only if $K$ is maximal among commutative subalgebras of $A$.
2. If $[K:k] = \deg A$, then $K$ splits $A$.
3. If $D$ is a central division algebra of degree $d$ over $k$, a subfield $K$ is maximal if and only if $[K:k] = d$, if and only if $C_D(K) = K$. Every subfield lies in a maximal one. If $d$ is prime, then $k[z]$ is a maximal subfield for every $z \in D \setminus k$.
:::

## 직관

나눗셈대수 안에서 원소 하나가 생성하는 부분대수는 체입니다. 그래서 나눗셈대수에는 부분체가 많습니다. 그러나 너무 클 수는 없습니다. 차원이 $d^2$인 나눗셈대수의 부분체는 차원이 $d$를 넘지 못하고, 하나를 골라 늘려 가면 언제나 정확히 $d$에서 멈춥니다.

늘릴 수 있는지는 중심화가 알려 줍니다. $K$의 모든 원소와 교환하는 원소가 $K$ 밖에 있으면 그것을 $K$에 더해도 여전히 가환이고, 나눗셈대수에서는 가환 부분대수가 체이므로 더 큰 부분체가 생깁니다. 그런 원소가 없으면 $K$는 자신의 중심화이고 [[centralizer-theorem|중심화 정리]]가 차원을 $d$로 정합니다.

이렇게 얻은 극대 부분체 $K$ 위에서는 $A$ 자신이 $n$차원 벡터공간이 되고, $A$의 원소를 왼쪽에서 곱하는 일은 $K$-선형사상입니다. 그래서 $A$는 $K$로 확대하면 $n \times n$ 행렬의 대수가 됩니다. [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]에서는 분해하는 체를 바깥에서 만들었는데, 나눗셈대수에서는 안에서 찾을 수 있습니다.

## 증명

:::idea
$C_A(K)$의 $k$ 위의 차원을 두 가지로 센다. 하나는 중심화 정리이고 하나는 $K$를 거쳐 세는 것이다. 분해는 $A$의 원소를 왼쪽에서, $K$의 원소를 오른쪽에서 곱하는 준동형이 단사라는 것과 차원으로 얻는다.
:::

:::hint
$C = C_A(K)$의 중심은 무엇인가? $C$를 $K$ 위의 대수로 보면 $\dim_K C$는 어떤 수의 제곱인가?
:::

:::hint
$K$의 원소를 오른쪽에서 곱해 $A$를 $K$ 위의 벡터공간으로 본다. $A$의 원소를 왼쪽에서 곱하는 것은 $K$-선형사상인가?
:::

:::proof
**1의 증명.** (i) $C = C_A(K)$라 하자. $K$는 체이므로 [[simple-ring|단순환]]의 (4)에 의해 단순환이다. [[centralizer-theorem|중심화 정리]]의 (1)과 (3)에 의해 $C$는 단순환이고 $Z(C) = Z(K) = K$이다. [[central-simple-algebra|중심 단순 대수]]의 (2)의 (iv)에 의해 $C$는 $K$ 위의 중심 단순 대수이다. $e = \deg C$라 하면 $\dim_K C = e^2$이고, $K$는 $k$ 위의 유한차원 나눗셈대수이므로 [[modules-over-a-division-ring|나눗셈환 위의 가군]]의 (4)의 (ii)에 의해 $\dim_k C = [K : k]\,e^2$이다. 중심화 정리의 (1)에 의해
$$
\begin{aligned}
(\deg A)^2 &= [K : k] \cdot \dim_k C \\
&= \bigl([K : k]\,e\bigr)^2
\end{aligned}
$$
이고 두 수가 모두 양수이므로 $\deg A = [K : k]\,e$이다.

(ii) (i)에 의해 (가)는 $e = 1$과 같다. [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 (2)의 (iii)을 $K$ 위의 중심 단순 대수 $C$에 쓰면 $e = 1$은 $C = K$, 곧 (나)와 같다. (나)가 성립하고 $R$이 $K$를 품는 가환 부분대수이면 $R \subseteq C_A(K) = K$이므로 (다)가 성립한다. (나)가 성립하지 않으면 $c \in C$이고 $c \notin K$인 $c$가 있다. $C$를 $K$ 위의 유한차원 대수로 보고 [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 (3)을 $c$에 쓰면, $c$에 계수가 $K$에 속하는 다항식을 대입한 값 전체 $K[c]$는 가환환이고 $K$와 $c$를 품는 $C$의 부분환이다. 이것은 $k$를 품으므로 $A$의 가환 부분대수이고 $K$보다 크다. 따라서 (다)가 성립하지 않는다.

**2의 증명.** $x \in A$와 $s \in K$에 대하여 $s \cdot x = xs$로 정하면 $K$가 가환환이므로 $A$는 $K$ 위의 벡터공간이다. 이 벡터공간을 $V$라 하자. $k$의 원소에서는 이 스칼라배가 $A$의 것과 같으므로 나눗셈환 위의 가군의 (4)의 (ii)에 의해 $n^2 = \dim_k A = n \dim_K V$이고 $\dim_K V = n$이다. $a \in A$에 대하여 $x$를 $ax$로 보내는 함수는 $a(xs) = (ax)s$이므로 $K$-선형사상이고, $a$를 이 함수로 보내는 함수 $A \to L(V, V)$([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]])는 $1$을 $1$로 보내는 환 준동형으로 $k$의 원소의 스칼라배를 보존한다. [[base-change-of-an-algebra|대수의 스칼라 확대]]의 (1)의 (iii)에 의해
$$
g(s \otimes a)(x) = axs
$$
인 $K$-대수 준동형 $g : A_K \to L(V, V)$가 있다. 중심 단순 대수의 (4)의 (iv)에 의해 $A_K$는 단순환이므로 단순환의 (4)에 의해 $g$는 단사이다. 대수의 스칼라 확대의 (1)의 (i)에 의해 $\dim_K A_K = n^2$이고, $V$의 기저를 하나 잡으면 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (2)와 (4)에 의해 $K$-대수로서 $L(V, V) \cong M_{n \times n}(K)$이므로 $\dim_K L(V, V) = n^2$이다. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)에 의해 $g$는 동형사상이고 $A_K \cong M_{n \times n}(K)$이다.

**3의 증명.** (i) [[division-ring|나눗셈환]]의 (4)에 의해 $D$의 가환 부분대수는 모두 체이다. 그러므로 $K$가 극대 부분체라는 것은 $A = D$로 둔 (1)의 (ii)의 (다)와 같고, (1)의 (ii)에서 두 동치가 나온다. 마지막 문장은 (2)이다.

(ii) $K$가 $D$의 부분체라 하자. $K$를 포함하는 $D$의 부분체의 $k$ 위의 차원은 $\dim_k D$ 이하인 자연수이므로, 그 가운데 차원이 가장 큰 $K'$이 있다. $K'$을 포함하고 $K'$과 다른 부분체는 차원이 더 크므로([[extension-field|확대체]]의 (2)의 (iii)) 없다. $K'$은 극대 부분체이다. $k$는 $D$의 부분체이므로 극대 부분체가 있다.

(iii) 유한차원 대수의 원소와 최소다항식의 (5)의 (i)에 의해 $k[z]$는 $D$의 부분체이고, $z \notin k$이므로 $[k[z] : k] > 1$이다. (1)의 (i)에 의해 이 수는 소수 $d$를 나누므로 $d$이다. (i)에 의해 $k[z]$는 극대 부분체이고 $C_D(k[z]) = k[z]$이다. $z$와 교환하는 원소는 $k[z]$의 모든 원소와 교환하므로(유한차원 대수의 원소와 최소다항식의 (1)의 (iii)) $C_D(z) = C_D(k[z])$이다.
:::

## 예시와 반례

:::example[사원수의 극대 부분체]
$\mathbf{H}$는 $\mathbb{R}$ 위의 차수 $2$인 중심 나눗셈대수입니다. (3)의 (iii)에 의해 $\mathbf{1}$의 실수배가 아닌 [[quaternion|사원수]] $q$마다 $\mathbb{R}[q]$가 극대 부분체입니다. $q = t\mathbf{1} + \widehat{v}$이고 $v \ne 0$이면 $\mathbb{R}[q] = \{s\mathbf{1} + r\widehat{v} : s, r \in \mathbb{R}\}$이고, $\widehat{v}$를 $\lVert v \rVert$로 나눈 것의 제곱이 $-\mathbf{1}$이므로 이것은 $\mathbb{C}$와 동형입니다. $\mathbb{R}^3$에서 원점을 지나는 직선마다 극대 부분체가 하나씩 있습니다. [[skolem-noether-theorem|스콜렘–뇌터 정리]]의 (3)에 의해 이들은 모두 켤레입니다.
:::

:::example[$\mathbf{H}$의 분해를 행렬로 보기]
$K = \{s\mathbf{1} + t\mathbf{i} : s, t \in \mathbb{R}\}$라 하고 (2)의 증명을 따라갑니다. $K$의 원소를 오른쪽에서 곱하면 $\mathbf{H}$는 $K$ 위의 $2$차원 벡터공간이고 $\mathbf{1}$, $\mathbf{j}$가 기저입니다. $\mathbf{i}\mathbf{j} = \mathbf{j}(-\mathbf{i})$이고 $\mathbf{j}\mathbf{j} = -\mathbf{1}$이므로 $\mathbf{i}$와 $\mathbf{j}$를 왼쪽에서 곱하는 사상의 행렬은
$$
\begin{pmatrix} \mathbf{i} & 0 \\ 0 & -\mathbf{i} \end{pmatrix},
\quad
\begin{pmatrix} 0 & -\mathbf{1} \\ \mathbf{1} & 0 \end{pmatrix}
$$
입니다. $\mathbf{i}$를 허수단위로 읽으면 둘째 행렬은 [[quaternion|사원수]]의 정의에 나오는 $\mathbf{j}$의 행렬에 $-1$을 곱한 것입니다. 두 행렬은 제곱이 모두 단위행렬의 $-1$배이고, 곱의 순서를 바꾸면 곱의 부호가 바뀝니다.
:::

:::example[행렬대수 안의 체]
$A = M_{2 \times 2}(\mathbb{Q})$에서 $x = \begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix}$는 $x^2 = 2I_2$를 만족합니다. $2$는 유리수의 제곱이 아니므로 $K = \mathbb{Q}[x]$는 $2$차 확대체이고 $[K : \mathbb{Q}] = \deg A$입니다. (1)의 (ii)에 의해 $x$와 교환하는 행렬은 $sI_2 + tx$($s, t \in \mathbb{Q}$)뿐입니다.
:::

:::counterexample[더 큰 부분체가 없지만 차수가 모자란 경우]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $A = M_{2 \times 2}(k)$라 합시다. $k$ 위에서 유한차원인 확대체는 $k$뿐이므로 $A$의 부분체는 $kI_2$ 하나이고 더 큰 부분체가 없습니다. 그러나 $[k : k] = 1$은 $\deg A = 2$가 아닙니다. 대각행렬 전체처럼 $kI_2$보다 큰 가환 부분대수가 있지만 체가 아닙니다. (3)의 (i)은 나눗셈대수에서만 쓸 수 있습니다.
:::

## 확인 질문

:::check[$D$가 $k$ 위의 $16$차원 중심 나눗셈대수일 때 부분체의 차수로 가능한 것은? $z \notin k$이면 $k[z]$는 극대 부분체인가?]
$\deg D = 4$이므로 부분체의 차수는 $4$의 약수 $1$, $2$, $4$ 가운데 하나입니다. 극대 부분체는 차수가 $4$인 것입니다. $4$는 소수가 아니므로 $k[z]$의 차수가 $2$일 수 있고, 그때 $C_D(z)$는 $k[z]$ 위의 차수 $2$인 중심 나눗셈대수입니다.
:::

:::check[$K$가 $D$의 극대 부분체이면 $K$보다 큰 가환 부분환이 $D$에 있을 수 있는가?]
없습니다. $R$이 $K$를 품는 가환 부분환이면 $k \subseteq K \subseteq R$이므로 $R$은 부분대수이고, $R \subseteq C_D(K) = K$입니다.
:::
