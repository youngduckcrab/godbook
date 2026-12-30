---
title: 행렬대수의 단순 부분대수
title_en: Simple Subalgebras of Matrix Algebras
aliases: [행렬대수에 넣기, 단순 대수의 매장, 체를 행렬로 나타내기, 사원수를 실행렬로 나타내기, embeddings into matrix algebras, simple subalgebras of a matrix algebra]
kind: theorem
field: ring-theory
msc: ["16K20", "15A30"]
level: undergrad
summary: 유한차원 단순 대수를 체 k 위의 n차 행렬대수에 넣을 수 있는 것은 그 단순가군의 차원이 n을 나눌 때이고, 넣는 방법은 켤레를 빼면 하나뿐이다. 차수가 d인 중심 나눗셈대수는 d의 제곱이 n을 나눌 때, 차수가 e인 확대체는 e가 n을 나눌 때 들어간다.
requires: [field, center-and-opposite-ring, central-simple-algebra, simple-ring, division-ring, left-module, matrix-rings-over-division-rings, direct-sum-of-left-modules, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, matrix-ring-over-a-ring, splitting-by-a-finite-extension, skolem-noether-theorem, centralizer-theorem, extension-field, ring-homomorphism, quaternion, endomorphism-ring-of-a-left-module]
proof: full
sources:
  - ref: stacks-project-brauer
    loc: "Theorem 074Q, brauer.tex:483–508; Theorem 074T, brauer.tex:528–564"
    checked: original
    note: "이 항목은 출처의 두 정리, 곧 스콜렘–뇌터 정리와 중심화 정리를 행렬대수에 쓴 것이다."
  - ref: bresar-shulman-frobenius-theorem
    loc: "3절, Theorem 3.1 과 증명, p.4; Theorem 3.4 와 증명, pp.4–5"
    checked: original
    note: "Theorem 3.1 은 유한차원 실 대수에 제곱이 −1 인 원소가 있을 조건이다. 행렬대수 Mₙ(ℝ) 에서는 n 이 짝수라는 것이고, 증명이 고르는 원소는 2 × 2 회전 행렬을 대각선에 늘어놓은 것이다. 제곱이 −I 인 실행렬을 다루는 예시와 같은 대상이다. Theorem 3.4 는 ℍ 가 들어갈 조건이고, 증명은 ℍ 가 정칙 표현으로 M₄(ℝ) 에 들어간다는 것을 쓴다. 사원수를 4 × 4 실행렬로 옮기는 예시와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $n$이 자연수라 하자. $k$-대수 준동형은 $1$을 $1$로 보내고, 행렬환은 [[matrix-ring-over-a-ring|환 위의 행렬환]], 부분대수와 중심화는 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. $B$가 $k$ 위의 유한차원 [[simple-ring|단순 대수]]이고 $T$가 단순 왼쪽 $B$-가군이며 $s = \dim_k T$라 하자. $T$는 동형을 빼면 하나뿐이므로 $s$는 $B$로 정해진다.

1. (단순 대수)
   - (i) $k$-대수 준동형 $B \to M_{n \times n}(k)$가 있는 것은 정확히 $s$가 $n$을 나눌 때이다. 이런 준동형은 모두 단사이다.
   - (ii) $f, g : B \to M_{n \times n}(k)$가 $k$-대수 준동형이면, 모든 $b \in B$에서 $g(b) = u\,f(b)\,u^{-1}$인 가역행렬 $u \in M_{n \times n}(k)$가 있다.
   - (iii) $f : B \to M_{n \times n}(k)$가 $k$-대수 준동형이고 $n = rs$이면, $M_{n \times n}(k)$에서 $f(B)$의 중심화는 $M_{r \times r}(\operatorname{End}_B(T))$와 동형인 $k$-대수이고 $k$ 위의 차원이 $n^2/\dim_k B$이다.
   - (iv) $m$이 자연수이고 $D$가 $k$ 위의 유한차원 [[division-ring|나눗셈대수]]이며 $B \cong M_{m \times m}(D)$이면 $s = m \dim_k D$이다.
2. (중심 단순 대수) $D$가 $k$ 위의 중심 나눗셈대수이고 $d = \deg D$이며 $m$이 자연수라 하자. $k$-대수 준동형 $M_{m \times m}(D) \to M_{n \times n}(k)$가 있는 것은 정확히 $md^2$이 $n$을 나눌 때이다. 특히 $M_{n \times n}(k)$에 $D$와 동형인 부분대수가 있는 것은 정확히 $d^2$이 $n$을 나눌 때이고, $M_{n \times n}(\mathbb{R})$에 [[quaternion|사원수]] 전체 $\mathbf{H}$와 동형인 부분대수가 있는 것은 정확히 $4$가 $n$을 나눌 때이다. $\deg$는 [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 것이다.
3. (확대체) $K$가 체이고 $\eta : k \to K$가 $\eta(1) = 1$인 [[ring-homomorphism|환 준동형]]이며, $K$가 $\eta(k)$의 [[extension-field|유한 확대]]이고 $e = [K : \eta(k)]$라 하자. $K$는 $\eta$를 구조 사상으로 하는 $k$-대수로 본다. $k$-대수 준동형 $K \to M_{n \times n}(k)$가 있는 것은 정확히 $e$가 $n$을 나눌 때이고, 그런 두 준동형은 (1)의 (ii)처럼 켤레이다. $e = n$이고 $f : K \to M_{n \times n}(k)$가 $k$-대수 준동형이면 $f(K)$의 중심화는 $f(K)$이다.
:::

:::english
Let $k$ be a field, $B$ a finite-dimensional simple $k$-algebra, and $s$ the $k$-dimension of its simple left module $T$.

1. There is a $k$-algebra homomorphism $B \to M_n(k)$ if and only if $s \mid n$. All such homomorphisms are injective, and any two of them are conjugate by an invertible matrix. If $n = rs$, the centralizer of the image is isomorphic to $M_r(\operatorname{End}_B(T))$ and has dimension $n^2/\dim_k B$. If $B \cong M_m(D)$ with $D$ a division algebra, then $s = m \dim_k D$.
2. If $D$ is a central division algebra of degree $d$, then $M_m(D)$ embeds in $M_n(k)$ if and only if $md^2 \mid n$. In particular $\mathbf{H}$ embeds in $M_n(\mathbb{R})$ if and only if $4 \mid n$.
3. An extension field $K$ of degree $e$ over $k$ embeds in $M_n(k)$ if and only if $e \mid n$, uniquely up to conjugation. If $e = n$, the image of $K$ is its own centralizer.
:::

## 직관

대수를 행렬로 나타내는 것은 그 대수를 $k^n$에 작용시키는 것입니다. 단순 대수의 유한차원 가군은 단순가군 $T$ 몇 벌의 직합뿐이므로, $k^n$에 작용할 수 있는지는 $n$이 $T$의 차원으로 나누어떨어지는지로 정해집니다. 작용하는 방법도 본질적으로 하나입니다. 기저를 바꾸면 서로 옮겨지고, 그것이 켤레입니다.

차원만 보면 $\mathbf{H}$는 $4$차원이고 $M_{2 \times 2}(\mathbb{R})$도 $4$차원입니다. 그러나 $\mathbf{H}$의 가군의 실수 차원은 $4$의 배수이므로 $\mathbf{H}$를 실수 행렬로 쓰려면 $4 \times 4$가 필요합니다. 들어갈 자리의 크기를 정하는 것은 대수의 차원이 아니라 단순가군의 차원입니다.

## 증명

:::idea
$M_{n \times n}(k)$를 $k^n$의 선형사상의 대수로 보면 $k$-대수 준동형 $B \to M_{n \times n}(k)$는 $k^n$ 위의 왼쪽 $B$-가군 구조이다. 켤레와 중심화는 스콜렘–뇌터 정리와 중심화 정리로 얻는다.
:::

:::hint
$k$ 위의 $n$차원 왼쪽 $B$-가군이 있으면 $k$-대수 준동형 $B \to M_{n \times n}(k)$를 어떻게 만드는가?
:::

:::proof
행렬 $M$을 $x$에서의 값이 $Mx$인 사상으로 보내는 함수는 $k$-대수의 동형사상 $M_{n \times n}(k) \to L(k^n, k^n)$이다([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (4)와 (8)). 그러므로 $V$가 $k$ 위의 $n$차원 벡터공간이면 기저를 하나 잡아 $L(V, V) \cong M_{n \times n}(k)$이고, [[left-module|왼쪽 가군]]의 (10)의 (ii)에 의해 $k$-대수 준동형 $B \to M_{n \times n}(k)$가 있는 것은 정확히 $k$ 위에서 $n$차원인 왼쪽 $B$-가군이 있을 때이다. 단순 왼쪽 $B$-가군이 동형을 빼면 하나뿐이라는 것은 [[simple-ring|단순환]]의 (3)의 (i)과 [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]의 (1)의 (iii)이다.

**1의 증명.** (i) $n$차원인 왼쪽 $B$-가군이 있으면 단순환의 (3)의 (ii)에 의해 $s$는 $n$을 나눈다. 거꾸로 $n = rs$이면 $r \ge 1$이고 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]] $T^r$은 $k$ 위에서 $rs = n$차원이다. 단사라는 것은 단순환의 (4)이다.

(ii) $M_{n \times n}(k)$는 [[central-simple-algebra|중심 단순 대수]]의 (2)의 (ii)에 의해 $k$ 위의 중심 단순 대수이므로 [[skolem-noether-theorem|스콜렘–뇌터 정리]]의 (1)의 (i)을 쓴다.

(iii) $f$로 $V = k^n$을 왼쪽 $B$-가군으로 보면 $f(B)$와 교환하는 행렬 전체는 $\operatorname{End}_B(V)$와 $k$-대수로서 동형이다. $V$와 $T^r$은 둘 다 $n$차원이므로 단순환의 (3)의 (ii)에 의해 $V \cong T^r$이고, [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (1)의 (iii), (4)의 (ii), (6)에 의해 $\operatorname{End}_B(V) \cong M_{r \times r}(\operatorname{End}_B(T))$이다. $f$는 단사이므로 $f(B)$는 차원이 $\dim_k B$인 단순 부분대수이고, [[centralizer-theorem|중심화 정리]]의 (1)에서 차원을 얻는다.

(iv) 나눗셈환 위의 행렬환의 (1)의 (i)에 의해 $D^m$은 단순 왼쪽 $M_{m \times m}(D)$-가군이고, 그 항목의 (5)에 의해 $\dim_k D^m = m \dim_k D$이다. 동형 $B \cong M_{m \times m}(D)$로 이것을 단순 왼쪽 $B$-가군으로 본다.

**2의 증명.** 중심 단순 대수의 (1)의 (i)에 의해 $B = M_{m \times m}(D)$는 단순환이고, (1)의 (iv)에 의해 $s = m \dim_k D = md^2$이다. (1)의 (i)을 쓴다. $m = 1$로 두고, 준동형이 단사이면 상이 $D$와 동형인 부분대수라는 것을 쓰면 다음 문장이 나온다. $\deg \mathbf{H} = 2$이므로 마지막 문장이 나온다.

**3의 증명.** $K$는 체이므로 단순환이고, 단순 왼쪽 $K$-가군은 $K$ 자신과 동형이다($m = 1$, $D = K$로 둔 (1)의 (iv)의 증명). $\dim_k K = e$이므로 $s = e$이고 (1)의 (i)과 (ii)를 쓴다. $e = n$이면 $f(K)$의 중심화는 (1)의 (iii)에 의해 $n^2/n = n$차원이고, $f(K)$가 가환환이므로 $n$차원인 $f(K)$를 포함한다. 따라서 둘은 같다.
:::

## 예시와 반례

:::example[제곱이 $-I$인 실행렬]
$k = \mathbb{R}$, $K = \mathbb{C}$로 두면 $\mathbb{R}$-대수 준동형 $\mathbb{C} \to M_{n \times n}(\mathbb{R})$은 $J^2 = -I_n$인 행렬 $J$를 고르는 것과 같습니다. $i$를 $J$로 보냅니다. (3)에 의해 이런 $J$는 $n$이 짝수일 때만 있고, $n$이 짝수이면 어느 두 $J$도 가역 실행렬로 켤레입니다. $n = 2$이면 $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이고, $J$와 교환하는 실행렬은 $sI_2 + tJ$뿐입니다.
:::

:::example[사원수를 $4 \times 4$ 실행렬로]
$\mathbf{H}$에서 $\mathbf{i}$와 $\mathbf{j}$를 왼쪽에서 곱하는 사상을 기저 $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$에 관한 행렬로 쓰면
$$
\begin{pmatrix}
0 & -1 & 0 & 0 \\
1 & 0 & 0 & 0 \\
0 & 0 & 0 & -1 \\
0 & 0 & 1 & 0
\end{pmatrix}
$$
과
$$
\begin{pmatrix}
0 & 0 & -1 & 0 \\
0 & 0 & 0 & 1 \\
1 & 0 & 0 & 0 \\
0 & -1 & 0 & 0
\end{pmatrix}
$$
입니다. (2)에 의해 $4$보다 작은 크기의 실행렬로는 $\mathbf{H}$를 나타낼 수 없고, (1)의 (ii)에 의해 $4 \times 4$ 실행렬로 나타내는 방법은 모두 이것과 켤레입니다.
:::

:::counterexample[차원은 작지만 들어가지 못하는 대수]
$M_{2 \times 2}(k)$는 $4$차원이고 $M_{3 \times 3}(k)$는 $9$차원이지만, $2$가 $3$을 나누지 않으므로 (2)에 의해 $k$-대수 준동형 $M_{2 \times 2}(k) \to M_{3 \times 3}(k)$는 없습니다. $2 \times 2$ 행렬을 왼쪽 위에 놓고 나머지를 $0$으로 채우는 함수는 곱을 보존하지만 $I_2$를 $I_3$으로 보내지 않습니다. 이 강의에서 부분대수는 $1$을 품습니다.
:::

:::counterexample[단순환이 아닌 대수를 넣는 여러 방법]
$k \times k$의 단순가군은 모두 $1$차원이어서 $k \times k$는 모든 $n \ge 2$에서 $M_{n \times n}(k)$에 들어갑니다. $n = 3$이면 $(s, t)$를 $\operatorname{diag}(s, t, t)$로 보내는 것과 $\operatorname{diag}(s, s, t)$로 보내는 것이 있고, $(1, 0)$의 상의 계수가 $1$과 $2$로 다르므로 둘은 켤레가 아닙니다. (1)의 (ii)에는 $B$가 단순환이라는 조건이 필요합니다.
:::

## 확인 질문

:::check[$M_{2 \times 2}(\mathbf{H})$를 $M_{n \times n}(\mathbb{R})$에 넣을 수 있는 가장 작은 $n$은? 그때 중심화는?]
$m = 2$, $d = 2$이므로 $md^2 = 8$이 $n$을 나누어야 하고, 가장 작은 $n$은 $8$입니다. 중심화의 차원은 $64/16 = 4$입니다. $r = 1$이므로 중심화는 단순가군의 자기준동형환이고, $\mathbf{H}^{\mathrm{op}} \cong \mathbf{H}$와 동형입니다.
:::

:::check[$\mathbb{Q}$ 위의 $3$차 확대체 $K$는 $M_{n \times n}(\mathbb{Q})$에 언제 들어가는가? $n = 6$일 때 중심화의 차원은?]
$3$이 $n$을 나눌 때입니다. $n = 6$이면 중심화의 차원은 $36/3 = 12$이고, $\operatorname{End}_K(K) \cong K$이므로 중심화는 $M_{2 \times 2}(K)$와 동형입니다. $M_{2 \times 2}(K)$의 $\mathbb{Q}$ 위의 차원은 $4 \cdot 3 = 12$입니다.
:::
