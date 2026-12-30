---
title: 브라우어 군
title_en: Brauer Group
aliases: [브라우어 동치, 브라우어 류, 중심 단순 대수의 유사, Br(k), Brauer group, Brauer equivalence, similar central simple algebras]
kind: definition
field: ring-theory
msc: ["16K50", "16K20"]
level: undergrad
summary: 체 k 위의 두 중심 단순 대수에 크기가 다를 수도 있는 행렬환을 씌워 동형이 될 때 둘을 브라우어 동치라 한다. 동치류 전체의 집합은 텐서곱을 곱셈으로 하는 아벨군이고, 이것이 k의 브라우어 군이다. 동치류마다 중심 나눗셈대수가 동형을 빼면 하나씩 있다.
requires: [field, central-simple-algebra, matrix-ring-over-a-ring, matrix-rings-over-division-rings, tensor-product-of-algebras, tensor-algebra, center-and-opposite-ring, enveloping-algebra-criterion, splitting-by-a-finite-extension, centralizer-theorem, equivalence-relation, operation-on-equivalence-classes, bilinear-map-of-modules, linear-maps-over-a-field, group, quaternion, tensor-product-of-commutative-algebras]
proof: full
sources:
  - ref: stacks-project-brauer
    loc: "Lemma 074K와 그 앞뒤의 글, Definition 074L, brauer.tex:380–435"
    checked: original
    note: "출처는 Mat(n, A) ≅ Mat(m, B) 인 두 중심 단순 대수를 similar 하다고 하고, 유사류의 아벨군으로 브라우어 군을 정의한다. Lemma 074K 가 (1)의 (i)과 (4)의 (iii)에 해당한다. 출처의 정의는 유사류 전체의 군이라고만 하고, 이 항목은 kⁿ 위의 곱셈의 집합에서 몫집합을 만들어 류를 원소로 하는 집합을 정한다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Definition 4.1, Lemma 4.2, Theorem 4.3, Corollary 4.4, p.10"
    checked: original
    note: "Definition 4.1 이 브라우어 동치이고, Lemma 4.2 와 그 뒤의 글이 텐서곱으로 군이 된다는 것이다. Corollary 4.4 의 2 의 (a), (b), (c)가 (4)의 (i), (ii), (iii)에 해당하고, 출처는 2 의 증명을 독자에게 맡긴다. 둘째 확인 질문은 Theorem 4.3 앞의 글에 있는 소거 규칙과 Corollary 4.4 의 2 의 (b)를 이은 것과 같다. Corollary 4.4 의 1 은 M_m(A) 와 M_n(B) 가 동형일 때 A 와 B 를 같은 대수 위의 행렬환으로 쓰는 것이고, 첫째 확인 질문과 관련된다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/Algebra/BrauerGroup/Defs.lean:44, :60, :66, :70, :76, :86, :97, :103"
    checked: original
    note: "출처는 중심 단순 대수의 묶음 CSA 위의 브라우어 동치가 동치관계라는 것을 증명하고 그 몫으로 BrauerGroup 을 정의한다. 텐서곱으로 군이 된다는 것의 증명은 파일 머리의 할 일 목록(:24)에 있다."
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion Algebras and Brauer group, Remark 7.5 뒤의 글, Lemma 7.6 과 증명, p.85"
    checked: original
    note: "출처는 A ⊗ M_r(F) 와 B ⊗ M_s(F) 가 동형이라는 관계로 브라우어 군을 정의하고, 류마다 나눗셈대수가 하나씩 있다고 적는다. Lemma 7.6 은 사원수 나눗셈대수의 류의 위수가 2 라는 것이고, 켤레로 반대환과 동형임을 얻는 증명도 예시 '사원수의 류'와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $A$, $A'$, $B$, $B'$이 $k$ 위의 [[central-simple-algebra|중심 단순 대수]]라 하자. 중심 나눗셈대수도 그 항목의 것이다. $M_{m \times m}(A)$는 [[matrix-ring-over-a-ring|환 위의 행렬환]], 대수의 텐서곱은 [[tensor-product-of-algebras|체 위의 대수의 텐서곱]], 반대환과 중심화는 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. $\cong$은 $k$-대수의 동형이다.

**브라우어 동치.** $M_{m \times m}(A) \cong M_{n \times n}(B)$인 자연수 $m$, $n$이 있을 때 $A$와 $B$가 **브라우어 동치**(Brauer equivalent)라고 하고 $A \sim B$로 쓴다.

**브라우어 군의 집합.** 자연수 $n$마다, [[bilinear-map-of-modules|쌍선형사상]] $\mu : k^n \times k^n \to k^n$ 가운데 $\mu$를 곱셈으로 하여 $k^n$이 $k$ 위의 중심 단순 대수가 되는 것 전체의 집합을 $\mathcal{C}_n(k)$로 쓴다. 그 대수를 $k^n_{\mu}$로 쓴다. 모든 자연수 $n$에 대한 $\mathcal{C}_n(k)$의 합집합을 $\mathcal{C}(k)$라 하자. $\mu, \nu \in \mathcal{C}(k)$에 대하여 두 대수 $k^m_{\mu}$, $k^n_{\nu}$가 브라우어 동치일 때 $\mu \sim \nu$로 쓴다. (1)에 의해 이것은 $\mathcal{C}(k)$ 위의 [[equivalence-relation|동치관계]]이다. [[operation-on-equivalence-classes|몫집합]]
$$
\operatorname{Br}(k) = \mathcal{C}(k)/{\sim}
$$
에 (3)의 곱셈을 준 것을 $k$의 **브라우어 군**(Brauer group)이라 한다.

다음이 성립한다.

1. (브라우어 동치의 성질)
   - (i) $r$, $s$가 자연수이고 $D$, $E$가 $k$ 위의 중심 나눗셈대수이며 $A \cong M_{r \times r}(D)$, $B \cong M_{s \times s}(E)$이면, $A \sim B$인 것은 정확히 $D \cong E$일 때이다.
   - (ii) $A \sim A$이다. $A \sim B$이면 $B \sim A$이다. $A \sim B$이고 $B \sim A'$이면 $A \sim A'$이다. $A \cong B$이면 $A \sim B$이다. $n$이 자연수이면 $A \sim M_{n \times n}(A)$이다.
   - (iii) $A \sim A'$이고 $B \sim B'$이면 $A \otimes_k B \sim A' \otimes_k B'$이고 $A^{\mathrm{op}} \sim A'^{\mathrm{op}}$이다.
2. (대수의 류) $A \cong k^n_{\mu}$인 $n$과 $\mu \in \mathcal{C}_n(k)$가 있고, $\mu$의 동치류는 $\mu$를 고르는 방법에 상관없이 $A$로 정해진다. 이 동치류를 $[A] \in \operatorname{Br}(k)$로 쓰고 $A$의 **브라우어 류**(Brauer class)라 한다. $[A] = [B]$인 것은 정확히 $A \sim B$일 때이다. $\operatorname{Br}(k)$의 모든 원소는 이렇게 얻어진다.
3. (군) $k$ 위의 모든 중심 단순 대수 $A$, $B$에서
   $$
   [A][B] = [A \otimes_k B]
   $$
   인 $\operatorname{Br}(k)$ 위의 이항연산이 정확히 하나 있다. 이 연산으로 $\operatorname{Br}(k)$는 [[group|아벨군]]이고 항등원은 $[k]$이며 $[A]^{-1} = [A^{\mathrm{op}}]$이다. 항등원 $[k]$를 $1$로 쓴다.
4. (류를 읽는 법)
   - (i) $[A] = 1$인 것은 정확히 $A \cong M_{n \times n}(k)$인 자연수 $n$이 있을 때이다. 이때 $n = \deg A$이다. $\deg$는 [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 것이다.
   - (ii) $A \cong B$인 것은 정확히 $[A] = [B]$이고 $\dim_k A = \dim_k B$일 때이다.
   - (iii) $\operatorname{Br}(k)$의 원소마다 그것이 류인 중심 나눗셈대수 $D$가 동형을 빼면 정확히 하나 있다. $[A] = [D]$인 것은 정확히 $A \cong M_{r \times r}(D)$인 자연수 $r$이 있을 때이다. 특히 $\operatorname{Br}(k) = \{1\}$인 것은 정확히 $k$ 위의 중심 나눗셈대수가 $k$뿐일 때이다.
   - (iv) $B$가 $A$의 부분대수이면 $C_A(B)$는 $k$ 위의 중심 단순 대수이고 $[A] = [B][C_A(B)]$이다.
5. (제곱이 $1$인 류) $n = \dim_k A$라 하자. 다음은 서로 동치이다. (가) $[A]^2 = 1$이다. (나) $A \cong A^{\mathrm{op}}$이다. (다) $A \otimes_k A \cong M_{n \times n}(k)$이다.
:::

:::english
Central simple algebras $A$ and $B$ over a field $k$ are *Brauer equivalent* if $M_{m}(A) \cong M_{n}(B)$ for some $m, n \ge 1$. Let $\mathcal{C}(k)$ be the set of all bilinear multiplications on the spaces $k^n$ ($n \ge 1$) that make $k^n$ a central simple algebra. The *Brauer group* $\operatorname{Br}(k)$ is the quotient of $\mathcal{C}(k)$ by Brauer equivalence.

1. If $A \cong M_r(D)$ and $B \cong M_s(E)$ with $D$, $E$ central division algebras, then $A \sim B$ if and only if $D \cong E$. Brauer equivalence is an equivalence relation compatible with tensor products and with passing to the opposite algebra.
2. Every central simple algebra $A$ has a well-defined class $[A] \in \operatorname{Br}(k)$, and $[A] = [B]$ if and only if $A \sim B$.
3. $[A][B] = [A \otimes_k B]$ makes $\operatorname{Br}(k)$ an abelian group with identity $[k]$ and inverses $[A]^{-1} = [A^{\mathrm{op}}]$.
4. $[A] = 1$ if and only if $A$ is a matrix algebra over $k$; $A \cong B$ if and only if $[A] = [B]$ and $\dim_k A = \dim_k B$; every class contains exactly one central division algebra up to isomorphism; if $B \subseteq A$ is a central simple subalgebra, then $[A] = [B][C_A(B)]$.
5. $[A]^2 = 1$ if and only if $A \cong A^{\mathrm{op}}$, if and only if $A \otimes_k A$ is a matrix algebra over $k$.
:::

## 직관

중심 단순 대수는 텐서곱에 닫혀 있고, $k$와 텐서곱하면 그대로입니다. 그러나 텐서곱을 하면 차원이 곱해지므로 $k$보다 큰 대수에는 텐서곱에 관한 역원이 없습니다. 그런데 $A \otimes_k A^{\mathrm{op}}$는 언제나 행렬대수입니다. 그래서 $k$ 위의 행렬대수를 모두 $1$로 치면 $A^{\mathrm{op}}$가 $A$의 역원이 됩니다. 브라우어 동치는 이렇게 행렬을 씌운 만큼의 차이를 무시하는 관계입니다.

무시하고 남는 것은 나눗셈대수입니다. 중심 단순 대수는 $M_{r \times r}(D)$이고, 류는 $r$을 잊고 $D$만 기억합니다. 그래서 브라우어 군의 원소는 $k$ 위의 중심 나눗셈대수를 하나씩 늘어놓은 것과 같습니다. 나눗셈대수끼리의 텐서곱은 나눗셈환이 아닐 수 있지만, 군에서는 그 안에 든 나눗셈대수를 다시 꺼내어 곱으로 삼습니다. 나눗셈대수의 목록에 곱셈이 생긴 것입니다.

중심 단순 대수를 모두 모은 것은 집합으로 다루지 않습니다. 원소로 아무 집합이나 쓸 수 있기 때문입니다. 대신 유한차원 대수는 기저를 잡으면 $k^n$ 위의 곱셈으로 옮겨지므로, $k^n$ 위의 곱셈만 모아 집합을 만들고 거기서 동치류를 만듭니다. $[A]$를 정할 때 쓴 기저는 류에 영향을 주지 않습니다.

## 증명

:::idea
아르틴–웨더번 정리의 유일성으로 브라우어 동치를 나눗셈대수의 동형으로 바꾼다. 행렬환을 씌우는 것과 텐서곱의 순서를 바꿀 수 있으므로 텐서곱은 동치류의 연산이 된다. 역원은 $A \otimes_k A^{\mathrm{op}}$가 행렬대수라는 것이다.
:::

:::hint
$A \cong M_{r \times r}(D)$이면 $M_{m \times m}(A)$는 $D$ 위의 어떤 크기의 행렬환인가?
:::

:::hint
$[A] = [B]$이고 차원이 같으면, $A$와 $B$를 같은 나눗셈대수 위의 행렬환으로 썼을 때 크기는 어떻게 되는가?
:::

:::proof
$m$, $n$이 자연수이고 $R$이 $k$-대수이면 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (6)의 (i)과 (8)에 의해 $M_{m \times m}(M_{n \times n}(R)) \cong M_{mn \times mn}(R)$이다. 또 $R \cong R'$이면 $M_{n \times n}(R) \cong M_{n \times n}(R')$이다(그 항목의 (4)의 (i)과 (8)). 아래에서 이 두 사실을 쓴다.

**1의 증명.** (i) $M_{m \times m}(A) \cong M_{n \times n}(B)$이면 $M_{mr \times mr}(D) \cong M_{ns \times ns}(E)$이고, [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]의 (6)에 의해 $D \cong E$이다. 거꾸로 $D \cong E$이면
$$
\begin{aligned}
M_{s \times s}(A) &\cong M_{sr \times sr}(D) \\
&\cong M_{rs \times rs}(E) \\
&\cong M_{r \times r}(B)
\end{aligned}
$$
이므로 $A \sim B$이다.

(ii) [[central-simple-algebra|중심 단순 대수]]의 (1)의 (i)에 의해 $A$, $B$, $A'$은 각각 중심 나눗셈대수 위의 행렬환과 동형이다. $k$-대수의 동형은 반사적이고 대칭적이고 추이적이므로 (i)에 의해 앞의 세 문장이 성립한다. $A \cong B$이면 $m = n = 1$로 둔다. 중심 단순 대수의 (2)의 (iii)에 의해 $M_{n \times n}(A)$는 중심 단순 대수이고, $M_{n \times n}(A) \cong M_{1 \times 1}(M_{n \times n}(A))$이므로 마지막 문장이 성립한다.

(iii) 중심 단순 대수의 (4)의 (iii)과 (2)의 (iii)에 의해 네 대수는 모두 중심 단순 대수이다. $M_{m \times m}(A) \cong M_{n \times n}(A')$이고 $M_{p \times p}(B) \cong M_{q \times q}(B')$이라 하자. [[tensor-product-of-algebras|체 위의 대수의 텐서곱]]의 (5)의 (iii)과 (4)의 (i)에 의해
$$
\begin{aligned}
&M_{mp \times mp}(A \otimes_k B) \\
&\quad \cong M_{m \times m}(A) \otimes_k M_{p \times p}(B) \\
&\quad \cong M_{n \times n}(A') \otimes_k M_{q \times q}(B') \\
&\quad \cong M_{nq \times nq}(A' \otimes_k B')
\end{aligned}
$$
이다. 또 환 위의 행렬환의 (5)와 (8), [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (3)의 (iv)에 의해
$$
\begin{aligned}
M_{m \times m}(A^{\mathrm{op}}) &\cong M_{m \times m}(A)^{\mathrm{op}} \\
&\cong M_{n \times n}(A')^{\mathrm{op}} \\
&\cong M_{n \times n}(A'^{\mathrm{op}})
\end{aligned}
$$
이다.

**2의 증명.** 쌍선형사상 $k^n \times k^n \to k^n$ 전체는 집합이므로 $\mathcal{C}_n(k)$와 $\mathcal{C}(k)$는 집합이고, (1)의 (ii)에 의해 $\sim$은 $\mathcal{C}(k)$ 위의 동치관계이다. $n = \dim_k A \ge 1$이고 $a_1, \dots, a_n$이 $A$의 기저라 하자. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (7)의 동형사상 $\kappa : k^n \to A$, $\kappa(x) = \sum_{i=1}^{n} x_ia_i$에 대하여
$$
\mu(x, y) = \kappa^{-1}\bigl(\kappa(x)\kappa(y)\bigr)
$$
로 두면 $\mu$는 쌍선형사상이고, $\kappa$는 덧셈과 스칼라배와 곱셈을 보존하는 전단사이다. [[tensor-algebra|텐서 대수]]의 (1)의 (ii)에 의해 $k^n$은 $\mu$를 곱셈으로 하는 $k$-대수이고 $\kappa : k^n_{\mu} \to A$는 $k$-대수의 동형사상이다. 중심 단순 대수의 (2)의 (i)에 의해 $\mu \in \mathcal{C}_n(k)$이다. $\nu \in \mathcal{C}(k)$이고 $A \cong k^{n'}_{\nu}$이면 $k^{n'}_{\nu} \cong k^n_{\mu}$이므로 (1)의 (ii)에 의해 $\nu \sim \mu$이다. 그러므로 $[A]$가 정해진다. $A \cong k^m_{\mu}$, $B \cong k^n_{\nu}$이면 (1)의 (ii)에 의해 $A \sim B$인 것은 정확히 $\mu \sim \nu$일 때이다. $\mu \in \mathcal{C}_n(k)$의 동치류는 $[k^n_{\mu}]$이다.

**3의 증명.** $\mu \in \mathcal{C}_m(k)$, $\nu \in \mathcal{C}_n(k)$라 하자. $k^m_{\mu} \otimes_k k^n_{\nu}$는 중심 단순 대수의 (4)의 (iii)에 의해 중심 단순 대수이고, 표준기저의 텐서 $e_i \otimes e_j$를 $(i - 1)n + j$번째에 놓은 열이 그 기저이다. 이 기저로 (2)의 증명처럼 만든 곱셈을 $\mu \ast \nu \in \mathcal{C}_{mn}(k)$라 하자. $\ast$는 $\mathcal{C}(k)$ 위의 이항연산이고 $\mu \ast \nu$의 동치류는 $[k^m_{\mu} \otimes_k k^n_{\nu}]$이다. (1)의 (iii)에 의해 $\ast$는 $\sim$과 호환되므로, [[operation-on-equivalence-classes|동치류 위의 연산]]의 (2)에 의해 $\operatorname{Br}(k)$에 연산이 정해지고 모든 $\mu, \nu \in \mathcal{C}(k)$에서 $[k^m_{\mu}][k^n_{\nu}] = [k^m_{\mu} \otimes_k k^n_{\nu}]$이다. $A \cong k^m_{\mu}$, $B \cong k^n_{\nu}$이면 $A \otimes_k B \cong k^m_{\mu} \otimes_k k^n_{\nu}$이므로 $[A][B] = [A \otimes_k B]$이다. (2)에 의해 $\operatorname{Br}(k)$의 모든 원소는 $[A]$ 꼴이므로 이런 연산은 하나뿐이다.

체 위의 대수의 텐서곱의 (4)의 (ii)에 의해 $(A \otimes_k B) \otimes_k A' \cong A \otimes_k (B \otimes_k A')$, $A \otimes_k B \cong B \otimes_k A$, $k \otimes_k A \cong A$이므로 연산은 결합법칙과 교환법칙을 만족하고 $[k]$가 항등원이다. [[enveloping-algebra-criterion|반대환과의 텐서곱에 의한 판정]]의 (1)에 의해 $n = \dim_k A$일 때 $A \otimes_k A^{\mathrm{op}} \cong M_{n \times n}(k)$이고, (1)의 (ii)에 의해 $M_{n \times n}(k) \sim k$이므로 $[A][A^{\mathrm{op}}] = [k]$이다.

**4의 증명.** (iii) 중심 단순 대수의 (1)의 (i)에 의해 $A \cong M_{r \times r}(D)$인 중심 나눗셈대수 $D$가 있고, (1)의 (ii)에 의해 $[A] = [D]$이다. $E$도 중심 나눗셈대수이고 $[E] = [D]$이면 $r = s = 1$로 둔 (1)의 (i)에 의해 $E \cong D$이다. $[A] = [D]$이면 $A \cong M_{r \times r}(E)$로 썼을 때 (1)의 (i)에 의해 $E \cong D$이므로 $A \cong M_{r \times r}(D)$이고, 역은 (1)의 (ii)이다. $k$는 류가 $1$인 중심 나눗셈대수이므로 마지막 문장이 나온다.

(i) (iii)에서 $D = k$로 둔 것이다. $\deg M_{n \times n}(k) = n$은 유한 확대에서의 분해와 차수의 (2)의 (i)이다.

(ii) $A \cong B$이면 류와 차원이 같다. 거꾸로 $[A] = [B]$이고 차원이 같으면, (iii)에 의해 같은 중심 나눗셈대수 $D$에 대하여 $A \cong M_{r \times r}(D)$, $B \cong M_{s \times s}(D)$이다. $r^2 \dim_k D = s^2 \dim_k D$이므로 $r = s$이고 $A \cong B$이다.

(iv) [[centralizer-theorem|중심화 정리]]의 (4)에 의해 $C_A(B)$는 중심 단순 대수이고 $B \otimes_k C_A(B) \cong A$이다.

**5의 증명.** (3)에 의해 $[A]^2 = 1$인 것은 정확히 $[A] = [A]^{-1} = [A^{\mathrm{op}}]$일 때이다. $\dim_k A^{\mathrm{op}} = \dim_k A$이므로 (4)의 (ii)에 의해 이것은 (나)와 같다. 또 $[A]^2 = [A \otimes_k A]$이고 $\dim_k (A \otimes_k A) = n^2 = \dim_k M_{n \times n}(k)$이므로 (4)의 (ii)에 의해 $[A]^2 = 1$은 (다)와 같다.
:::

## 예시와 반례

:::example[사원수의 류]
[[quaternion|사원수]] 전체 $\mathbf{H}$는 $\mathbb{R}$과 동형이 아닌 $\mathbb{R}$ 위의 중심 나눗셈대수이므로 $\operatorname{Br}(\mathbb{R})$에서 $[\mathbf{H}] \ne 1$입니다. $q$를 켤레 $q^*$로 보내는 함수는 곱의 순서를 뒤집으므로 $\mathbf{H} \cong \mathbf{H}^{\mathrm{op}}$이고, (5)에 의해 $[\mathbf{H}]^2 = 1$입니다. 나눗셈대수 $\mathbf{H}$ 둘을 텐서곱하면 $\mathbb{R}$ 위의 $4 \times 4$ 행렬의 대수가 됩니다.
:::

:::example[류로 텐서곱을 알아내기]
$A = M_{2 \times 2}(\mathbf{H})$라 하면 $[A] = [\mathbf{H}]$입니다. $A \otimes_{\mathbb{R}} \mathbf{H}$의 류는 $[\mathbf{H}]^2 = 1$이고 차원은 $16 \cdot 4 = 64$이므로, (4)의 (i)에 의해 $M_{8 \times 8}(\mathbb{R})$과 동형입니다. 동형사상을 적지 않고도 류와 차원만으로 대수를 알아냅니다.
:::

:::counterexample[차원만 같은 두 대수]
$M_{2 \times 2}(\mathbb{R})$과 $\mathbf{H}$는 둘 다 $\mathbb{R}$ 위의 $4$차원 중심 단순 대수이지만 류가 $1$과 $[\mathbf{H}]$로 다르므로 동형이 아닙니다. (4)의 (ii)에서 류의 조건을 뺄 수 없습니다.
:::

:::counterexample[중심이 큰 단순 대수]
$\mathbb{C}$는 $\mathbb{R}$ 위의 단순 대수이지만 중심 단순 대수가 아닙니다. $\mathbb{C}^{\mathrm{op}} = \mathbb{C}$이고 [[tensor-product-of-commutative-algebras|가환 대수의 텐서곱]]의 (8)에 의해 $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C} \cong \mathbb{C} \times \mathbb{C}$입니다. 이것은 $\mathbb{R}$ 위의 행렬대수가 아니고 단순환도 아닙니다. 중심이 $k$보다 큰 단순 대수까지 넣으면 텐서곱에 닫혀 있지 않습니다.
:::

## 확인 질문

:::check[$A \sim B$이면 둘 가운데 하나는 다른 하나 위의 행렬환과 동형인가?]
아닙니다. $D$가 중심 나눗셈대수이고 $A = M_{2 \times 2}(D)$, $B = M_{3 \times 3}(D)$이면 $A \sim B$입니다. $A \cong M_{n \times n}(B)$이면 $2 = 3n$이어야 하고 $B \cong M_{n \times n}(A)$이면 $3 = 2n$이어야 하므로 둘 다 될 수 없습니다. 크기를 맞추려면 양쪽에 행렬환을 씌워야 합니다.
:::

:::check[$A$, $B$, $C$가 $k$ 위의 중심 단순 대수이고 $A \otimes_k C \cong B \otimes_k C$이면 $A \cong B$인가?]
그렇습니다. 군 $\operatorname{Br}(k)$에서 $[A][C] = [B][C]$이므로 $[A] = [B]$이고, $\dim_k C$로 나누면 $\dim_k A = \dim_k B$입니다. (4)의 (ii)에 의해 $A \cong B$입니다.
:::
