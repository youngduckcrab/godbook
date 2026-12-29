---
title: 사영 가군과 멱등행렬
title_en: Projective Modules and Idempotent Matrices
aliases: [멱등행렬, 쌍대기저 쌍, 쌍대기저 보조정리, 사영 가군의 쌍대기저, 사영 가군의 쌍대, idempotent matrix, dual basis lemma, dual basis pair, coordinate system of a projective module, dual of a projective module]
kind: theorem
field: ring-theory
msc: ["13C10", "15A04"]
level: undergrad
summary: "유한생성 사영 가군은 모든 원소를 유한 개의 원소와 준동형으로 되살려 적을 수 있는 가군이고, 멱등행렬의 상과 동형인 가군이다. 두 멱등행렬의 상이 동형일 조건을 행렬의 곱으로 적고, 사영 가군의 쌍대가 사영 가군이며 이중 쌍대가 원래 가군과 동형임을 보인다."
requires: [ring-examples, matrix-over-a-ring, matrix-product-over-a-ring, module, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, direct-sum-of-modules, internal-direct-sum-of-submodules, independence-and-basis-of-modules, matrix-of-homomorphism-of-free-modules, module-of-homomorphisms, finitely-generated-projective-module]
proof: full
sources:
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "5장 2절, Theorem 2.1 과 이어지는 정의, p.247–249; Fact 2.2, p.249; Fact 2.9, p.252–253; Lemma 2.10, p.253; 5장 5절, Proposition 5.3, p.262"
    checked: original
    note: "Theorem 2.1 의 (b1), (b2)가 (1)의 (i), (iii)이고, 출처는 (b1)의 두 열을 좌표계(coordinate system)라 부르며 기저(basis)라 부르는 저자도 있다고 적는다. 성분이 α_i(g_j) 인 행렬이 (2)의 E 이고 (i, j) 자리의 약속이 같다. 출처는 멱등행렬을 projection matrix, projector 라 부른다. Fact 2.2 가 (1)의 (ii)의 쌍대 가군에 관한 부분과 (6)이고, 쌍대 가군이 전치행렬의 상이라는 것까지 적는다. Proposition 5.3 이 같은 말을 되풀이한다. Fact 2.9 는 사영 가군 사이의 준동형을 행렬로 적는다. (5)는 거기서 두 준동형이 서로 역인 조건을 읽은 것이다. Lemma 2.10 은 두 상이 동형일 조건을 0 을 덧붙인 두 행렬의 닮음으로 적는다. 이 항목의 꼴과 다르다."
  - ref: stacks-project-algebra
    loc: "Projective modules 절(Section 05CD), Lemma 0D47 의 증명, algebra.tex:18909–18933"
    checked: original
    note: "출처는 아이디얼 I 의 원소가 모두 멱영원일 때, 몫환 R/I 위의 유한생성 사영 가군을 (R/I)^n 위의 projector 인 n×n 행렬로 적고, 그 행렬을 R 위의 projector 로 올려 그 상을 얻는다. (4)의 표현을 쓰는 자리이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. $R$-준동형, 동형사상, 항등함수 $i_M$은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, 기저와 일차결합 사상은 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다. 행렬의 집합 $M_{m \times n}(R)$과 단위행렬 $I_n$은 [[matrix-over-a-ring|가환환 위의 행렬]]의 것, 곱과 전치는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, $T_A : R^n \to R^m$은 [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 것이다. 쌍대 가군 $P^\vee$, 이중 쌍대로 가는 준동형 $\eta_P : P \to P^{\vee\vee}$, 기저의 쌍대기저는 [[module-of-homomorphisms|준동형의 가군]]의 것이다. 사영 가군은 [[finitely-generated-projective-module|유한생성 사영 가군]]의 것이고 늘 유한생성이다.

**멱등행렬.** $n$이 자연수이고 $E \in M_{n \times n}(R)$일 때, $E$가 **멱등행렬**(idempotent matrix)인 것은 정확히 $EE = E$일 때이다.

**쌍대기저 쌍.** $P$가 $R$-가군이고 $n$이 $0$ 이상인 정수라 하자. $P$의 원소의 열 $x_1, \dots, x_n$과 $P^\vee$의 원소의 열 $f_1, \dots, f_n$이 길이 $n$인 $P$의 **쌍대기저 쌍**(dual basis pair)인 것은 정확히 모든 $x \in P$에서
$$
x = \sum_{k=1}^{n} f_k(x)\,x_k
$$
일 때이다. $x_1, \dots, x_n$이 $P$의 기저일 것은 요구하지 않는다.

1. (쌍대기저 쌍) $P$가 $R$-가군이라 하자.
   - (i) $P$가 사영 가군인 것은 정확히 $P$의 쌍대기저 쌍이 있을 때이다.
   - (ii) $x_1, \dots, x_n$과 $f_1, \dots, f_n$이 $P$의 쌍대기저 쌍이면, 모든 $R$-가군 $N$과 모든 $R$-준동형 $\alpha : P \to N$, 모든 $x \in P$에서 $\alpha(x) = \sum_{k=1}^{n} f_k(x)\,\alpha(x_k)$이다. 특히 모든 $f \in P^\vee$에서 $f = \sum_{k=1}^{n} f(x_k)\,f_k$이다. 따라서 $x_1, \dots, x_n$은 $P$를 생성하고 $f_1, \dots, f_n$은 $P^\vee$를 생성한다.
   - (iii) $P$가 사영 가군이고 $x_1, \dots, x_n$이 $P$를 생성하면, $x_1, \dots, x_n$과 $f_1, \dots, f_n$이 쌍대기저 쌍인 $P^\vee$의 원소의 열 $f_1, \dots, f_n$이 있다.
   - (iv) $x_1, \dots, x_n$이 $P$의 기저이고 $f_1, \dots, f_n$이 그 쌍대기저이면 둘은 쌍대기저 쌍이다. 거꾸로 $x_1, \dots, x_n$과 $f_1, \dots, f_n$이 $P$의 쌍대기저 쌍이면, $x_1, \dots, x_n$이 $P$의 기저인 것은 정확히 모든 $k$에서 $f_k(x_k) = 1$이고 $j \ne k$인 모든 $j$, $k$에서 $f_j(x_k) = 0$일 때이다. 그때 $f_1, \dots, f_n$은 이 기저의 쌍대기저이다.
2. (쌍대기저 쌍이 주는 행렬) $n$이 자연수이고 $x_1, \dots, x_n$과 $f_1, \dots, f_n$이 $P$의 쌍대기저 쌍이라 하자. $(j, k)$ 성분이 $f_j(x_k)$인 $E \in M_{n \times n}(R)$를 이 쌍의 **행렬**이라 하고, $x \in P$를 $j$번째 성분이 $f_j(x)$인 $R^n$의 원소로 보내는 함수를 $\varepsilon : P \to R^n$, $x_1, \dots, x_n$의 일차결합 사상을 $\lambda : R^n \to P$라 하자.
   - (i) $\varepsilon$과 $\lambda$는 $R$-준동형이고 $\lambda \circ \varepsilon = i_P$, $\varepsilon \circ \lambda = T_E$이다. $E$의 $k$번째 열은 $\varepsilon(x_k)$이다.
   - (ii) $E$는 멱등행렬이고, $\varepsilon$은 $P$에서 $\operatorname{Ran} T_E$로의 동형사상이다.
3. (멱등행렬의 상) $n$이 자연수이고 $E \in M_{n \times n}(R)$가 멱등행렬이라 하자.
   - (i) $I_n - E$도 멱등행렬이고, $\operatorname{Ran} T_E = \operatorname{Ker} T_{I_n - E} = \{x \in R^n : Ex = x\}$이며 $\operatorname{Ker} T_E = \operatorname{Ran} T_{I_n - E}$이다. $R^n$은 $\operatorname{Ran} T_E$와 $\operatorname{Ran} T_{I_n - E}$의 내부 직합이다.
   - (ii) $\operatorname{Ran} T_E$는 사영 가군이다. $x_k$가 $E$의 $k$번째 열이고 $f_j$가 $\operatorname{Ran} T_E$의 원소를 그 $j$번째 성분으로 보내는 함수이면, $x_1, \dots, x_n$과 $f_1, \dots, f_n$은 $\operatorname{Ran} T_E$의 쌍대기저 쌍이고 그 행렬은 $E$이다.
4. (멱등행렬에 의한 판정) $R$-가군 $P$가 사영 가군인 것은 정확히 $P \cong \operatorname{Ran} T_E$인 자연수 $n$과 멱등행렬 $E \in M_{n \times n}(R)$가 있을 때이다. $n$이 자연수이고 사영 가군 $P$가 길이 $n$인 열로 생성되면 그 $n$으로 그런 $E$가 있다.
5. (두 상이 동형일 조건) $m$, $n$이 자연수이고 $E \in M_{n \times n}(R)$, $F \in M_{m \times m}(R)$가 멱등행렬이면, $\operatorname{Ran} T_E \cong \operatorname{Ran} T_F$인 것은 정확히 $BA = E$이고 $AB = F$인 $A \in M_{m \times n}(R)$, $B \in M_{n \times m}(R)$가 있을 때이다.
6. (쌍대) $P$가 사영 가군이고 $x_1, \dots, x_n$과 $f_1, \dots, f_n$이 $P$의 쌍대기저 쌍이라 하자.
   - (i) $f_1, \dots, f_n$과 $\eta_P(x_1), \dots, \eta_P(x_n)$은 $P^\vee$의 쌍대기저 쌍이다. 따라서 $P^\vee$는 사영 가군이다.
   - (ii) $\eta_P : P \to P^{\vee\vee}$는 동형사상이다.
   - (iii) $n \ge 1$이고 (2)의 뜻에서 $P$의 이 쌍의 행렬이 $E$이면, (i)의 쌍의 행렬은 $E^T$이다. 따라서 $E$가 멱등행렬이고 $P \cong \operatorname{Ran} T_E$이면 $E^T$도 멱등행렬이고 $P^\vee \cong \operatorname{Ran} T_{E^T}$이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. $R$-homomorphisms, isomorphisms and the identity function $i_M$ are those of the entry on module homomorphisms, $\operatorname{Ker}$ and $\operatorname{Ran}$ are those of the entry on kernels and images, generation is as in the entry on generated submodules, bases and linear combination maps are those of the entry on linear independence and bases, and internal direct sums are those of the entry on internal direct sums. The set of matrices $M_{m \times n}(R)$ and the identity matrix $I_n$ are those of the entry on matrices over a commutative ring, products and transposes are those of the entry on matrix products over a ring, and $T_A : R^n \to R^m$ is that of the entry on matrices of homomorphisms of free modules. The dual module $P^\vee$, the homomorphism $\eta_P : P \to P^{\vee\vee}$ to the double dual and the dual basis of a basis are those of the entry on modules of homomorphisms. Projective modules are those of the entry on finitely generated projective modules, and are always finitely generated.

**Idempotent matrices.** For a natural number $n$, a matrix $E \in M_{n \times n}(R)$ is an **idempotent matrix** if and only if $EE = E$.

**Dual basis pairs.** Let $P$ be an $R$-module and $n$ an integer with $n \ge 0$. A sequence $x_1, \dots, x_n$ of elements of $P$ and a sequence $f_1, \dots, f_n$ of elements of $P^\vee$ form a **dual basis pair** of $P$ of length $n$ if and only if
$$
x = \sum_{k=1}^{n} f_k(x)\,x_k
$$
for all $x \in P$. It is not required that $x_1, \dots, x_n$ be a basis of $P$.

1. (Dual basis pairs) Let $P$ be an $R$-module.
   - (i) $P$ is a projective module if and only if $P$ has a dual basis pair.
   - (ii) If $x_1, \dots, x_n$ and $f_1, \dots, f_n$ form a dual basis pair of $P$, then $\alpha(x) = \sum_{k=1}^{n} f_k(x)\,\alpha(x_k)$ for all $R$-modules $N$, all $R$-homomorphisms $\alpha : P \to N$ and all $x \in P$. In particular $f = \sum_{k=1}^{n} f(x_k)\,f_k$ for all $f \in P^\vee$. Hence $x_1, \dots, x_n$ generate $P$ and $f_1, \dots, f_n$ generate $P^\vee$.
   - (iii) If $P$ is a projective module and $x_1, \dots, x_n$ generate $P$, there is a sequence $f_1, \dots, f_n$ of elements of $P^\vee$ such that $x_1, \dots, x_n$ and $f_1, \dots, f_n$ form a dual basis pair.
   - (iv) If $x_1, \dots, x_n$ is a basis of $P$ and $f_1, \dots, f_n$ is its dual basis, the two form a dual basis pair. Conversely, if $x_1, \dots, x_n$ and $f_1, \dots, f_n$ form a dual basis pair of $P$, then $x_1, \dots, x_n$ is a basis of $P$ if and only if $f_k(x_k) = 1$ for all $k$ and $f_j(x_k) = 0$ for all $j$, $k$ with $j \ne k$. In that case $f_1, \dots, f_n$ is the dual basis of this basis.
2. (The matrix of a dual basis pair) Let $n$ be a natural number and let $x_1, \dots, x_n$ and $f_1, \dots, f_n$ form a dual basis pair of $P$. The matrix $E \in M_{n \times n}(R)$ with $(j, k)$ entry $f_j(x_k)$ is called the **matrix** of this pair. Let $\varepsilon : P \to R^n$ be the function sending $x \in P$ to the element of $R^n$ whose $j$-th component is $f_j(x)$, and let $\lambda : R^n \to P$ be the linear combination map of $x_1, \dots, x_n$.
   - (i) $\varepsilon$ and $\lambda$ are $R$-homomorphisms, $\lambda \circ \varepsilon = i_P$ and $\varepsilon \circ \lambda = T_E$. The $k$-th column of $E$ is $\varepsilon(x_k)$.
   - (ii) $E$ is an idempotent matrix, and $\varepsilon$ is an isomorphism from $P$ to $\operatorname{Ran} T_E$.
3. (The image of an idempotent matrix) Let $n$ be a natural number and $E \in M_{n \times n}(R)$ an idempotent matrix.
   - (i) $I_n - E$ is also an idempotent matrix, $\operatorname{Ran} T_E = \operatorname{Ker} T_{I_n - E} = \{x \in R^n : Ex = x\}$ and $\operatorname{Ker} T_E = \operatorname{Ran} T_{I_n - E}$. $R^n$ is the internal direct sum of $\operatorname{Ran} T_E$ and $\operatorname{Ran} T_{I_n - E}$.
   - (ii) $\operatorname{Ran} T_E$ is a projective module. If $x_k$ is the $k$-th column of $E$ and $f_j$ is the function sending an element of $\operatorname{Ran} T_E$ to its $j$-th component, then $x_1, \dots, x_n$ and $f_1, \dots, f_n$ form a dual basis pair of $\operatorname{Ran} T_E$, and its matrix is $E$.
4. (Criterion by idempotent matrices) An $R$-module $P$ is a projective module if and only if there are a natural number $n$ and an idempotent matrix $E \in M_{n \times n}(R)$ with $P \cong \operatorname{Ran} T_E$. If $n$ is a natural number and a projective module $P$ is generated by a sequence of length $n$, such an $E$ exists for that $n$.
5. (When two images are isomorphic) If $m$, $n$ are natural numbers and $E \in M_{n \times n}(R)$, $F \in M_{m \times m}(R)$ are idempotent matrices, then $\operatorname{Ran} T_E \cong \operatorname{Ran} T_F$ if and only if there are $A \in M_{m \times n}(R)$ and $B \in M_{n \times m}(R)$ with $BA = E$ and $AB = F$.
6. (Duals) Let $P$ be a projective module and let $x_1, \dots, x_n$ and $f_1, \dots, f_n$ form a dual basis pair of $P$.
   - (i) $f_1, \dots, f_n$ and $\eta_P(x_1), \dots, \eta_P(x_n)$ form a dual basis pair of $P^\vee$. Hence $P^\vee$ is a projective module.
   - (ii) $\eta_P : P \to P^{\vee\vee}$ is an isomorphism.
   - (iii) If $n \ge 1$ and $E$ is the matrix, in the sense of (2), of this pair of $P$, then the matrix of the pair in (i) is $E^T$. Hence if $E$ is an idempotent matrix and $P \cong \operatorname{Ran} T_E$, then $E^T$ is also an idempotent matrix and $P^\vee \cong \operatorname{Ran} T_{E^T}$.
:::

## 직관

기저가 있으면 원소 $x$를 좌표로 적고, 좌표에서 $x$를 되살릴 수 있습니다. 사영 가군에는 기저가 없을 수 있지만 이 왕복은 남아 있습니다. $f_1(x), \dots, f_n(x)$가 $x$의 좌표 구실을 하고, 그것을 계수로 $x_1, \dots, x_n$을 더하면 $x$가 돌아옵니다. 다른 점은 좌표가 $R^n$ 전체를 채우지 않아도 된다는 것입니다. 필요한 것보다 많은 수로 원소를 적는 것이라서, 좌표로 쓰이는 수들 사이에 관계가 있을 수 있습니다.

어떤 $r \in R^n$이 좌표인지는 왕복을 거꾸로 해 보면 압니다. $r$을 계수로 원소를 만들고 그 좌표를 다시 읽습니다. $r$이 좌표였다면 그대로 돌아오고, 아니라면 좌표인 다른 원소로 바뀝니다. 두 번 해도 한 번 한 것과 같습니다. 이 과정의 행렬이 (2)의 $E$이고, 두 번 한 것이 한 번 한 것과 같다는 말이 $EE = E$입니다. 그래서 사영 가군은 $Ex = x$라는 연립방정식의 해로 적힙니다.

행렬의 자리는 $x_k$의 좌표를 $k$번째 열에 놓는 것으로 정했습니다. 준동형의 행렬에서 기저의 원소가 간 곳을 열에 놓은 것과 같은 약속입니다. 행과 열을 바꾸면 쌍대 가군의 행렬이 됩니다. (6)에서 전치가 나오는 까닭입니다.

[[module-of-homomorphisms|준동형의 가군]]의 (7)의 (iv)의 기호 $\kappa(f, y)$, 곧 $x$를 $f(x)y$로 보내는 준동형으로 적으면, 쌍대기저 쌍의 조건은 $\kappa(f_1, x_1) + \cdots + \kappa(f_n, x_n) = i_P$라는 등식 하나입니다. 항등함수가, 값이 모두 한 원소의 배수인 준동형 유한 개의 합이라는 말입니다.

## 증명

:::idea
전사 $R^n \to P$의 오른쪽 역 $s$의 성분을 읽으면 $f_1, \dots, f_n$이 나온다. $\lambda \circ \varepsilon = i_P$이면 순서를 바꾼 $\varepsilon \circ \lambda$는 두 번 합성해도 그대로이다.
:::

:::hint
(1)의 (iii)에서 $s : P \to R^n$의 $k$번째 성분은 $P^\vee$의 원소이다. $\lambda(s(x))$를 성분으로 적어 보라.
:::

:::hint
(5)에서 동형사상 $\alpha : \operatorname{Ran} T_E \to \operatorname{Ran} T_F$를 $R^n \to R^m$으로 넓히려면 앞에 무엇을 합성하면 되는가?
:::

:::proof
$n \ge 0$에서 $R^n$은 길이 $n$인 열 $R, \dots, R$의 직합이다([[direct-sum-of-modules|가군의 유한 직합]]의 (3)). 그 $k$번째 사영을 $\operatorname{pr}_k$로 쓴다.

**1의 증명.** (iii)을 먼저 보인다. $x_1, \dots, x_n$의 일차결합 사상 $\lambda : R^n \to P$는 가군의 일차독립과 기저의 (1)에 의해 전사이다. $P$가 사영 가군이므로 유한생성 사영 가군의 (1)의 (ii)에 의해 $\lambda \circ s = i_P$인 $R$-준동형 $s : P \to R^n$이 있다. $f_k = \operatorname{pr}_k \circ s \in P^\vee$로 두면 모든 $x \in P$에서 $x = \lambda(s(x)) = \sum_{k=1}^{n} f_k(x)\,x_k$이다.

(i) $P$가 사영 가군이면 유한생성이므로 (iii)에 의해 쌍대기저 쌍이 있다. 거꾸로 $x_1, \dots, x_n$과 $f_1, \dots, f_n$이 쌍대기저 쌍이라 하자. $k$번째 성분이 $f_k(x)$인 원소로 $x$를 보내는 함수 $\varepsilon : P \to R^n$은 가군의 유한 직합의 (5)의 (ii)에 의해 $R$-준동형이다. $\lambda$가 $x_1, \dots, x_n$의 일차결합 사상이면 $\lambda \circ \varepsilon = i_P$이므로, 유한생성 사영 가군의 (1)의 (iv)와 마지막 문장에 의해 $P$는 사영 가군이다.

(ii) $x = \sum_{k=1}^{n} f_k(x)\,x_k$의 양변에 $\alpha$를 쓰면 첫 등식을 얻는다. $N = R$, $\alpha = f$로 두면 $R$가 가환이므로 $f(x) = \sum_{k=1}^{n} f(x_k)\,f_k(x)$이다. 생성한다는 것은 두 등식에서 바로 나온다.

(iv) 앞부분은 준동형의 가군의 (7)의 (i)의 첫 등식이다. 이제 쌍대기저 쌍이 주어졌다고 하자. 성분의 조건이 성립하고 $\sum_{k=1}^{n} r_k x_k = 0$이면, 양변에 $f_j$를 써서 $r_j = 0$을 얻으므로 $x_1, \dots, x_n$은 일차독립이다. (ii)에 의해 이 열은 $P$를 생성하므로 기저이다. 거꾸로 $x_1, \dots, x_n$이 기저이면, $x_k = \sum_{j=1}^{n} f_j(x_k)\,x_j$이고 가군의 일차독립과 기저의 (2)에 의해 계수가 하나로 정해지므로 $f_k(x_k) = 1$이고 $j \ne k$이면 $f_j(x_k) = 0$이다. 준동형의 가군의 (7)의 (i)에 의해 그런 열은 쌍대기저 하나뿐이다.

**2의 증명.** (i) $\varepsilon$과 $\lambda$가 $R$-준동형이고 $\lambda \circ \varepsilon = i_P$인 것은 (1)의 (i)의 증명에서 보았다. $E$의 $k$번째 열의 $j$번째 성분은 $f_j(x_k)$이므로 그 열은 $\varepsilon(x_k)$이다. $\lambda(e_k) = x_k$이므로 $\varepsilon \circ \lambda$는 $e_k$를 $E$의 $k$번째 열로 보내고, 자유 가군 사이 준동형의 행렬의 (1)의 (ii)에 의해 $\varepsilon \circ \lambda = T_E$이다.

(ii) $T_{EE} = T_E \circ T_E = \varepsilon \circ (\lambda \circ \varepsilon) \circ \lambda = \varepsilon \circ \lambda = T_E$이므로 같은 항목의 (1)의 (ii)에 의해 $EE = E$이다. $\lambda \circ \varepsilon = i_P$이므로 $\varepsilon$은 단사이고 $\lambda$는 전사이다. 따라서 $\operatorname{Ran} T_E = \varepsilon(\operatorname{Ran} \lambda) = \operatorname{Ran} \varepsilon$이고, 가군 준동형의 핵과 상의 (6)의 (i)에 의해 $\varepsilon : P \to \operatorname{Ran} T_E$는 동형사상이다.

**3의 증명.** (i) $G = I_n - E$라 하면 환 위의 행렬의 곱과 전치의 (4)에 의해 $GG = I_n - E - E + EE = I_n - E = G$이다. $x \in R^n$에서 $Gx = x - Ex$이므로 $\operatorname{Ker} T_G = \{x : Ex = x\}$이다. $Ex = x$이면 $x \in \operatorname{Ran} T_E$이고, $x = Ey$이면 $Ex = EEy = Ey = x$이므로 $\operatorname{Ran} T_E = \operatorname{Ker} T_G$이다. $I_n - G = E$이므로 이것을 $G$에 쓰면 $\operatorname{Ran} T_G = \operatorname{Ker} T_E$이다.

모든 $x \in R^n$에서 $x = Ex + Gx$이므로 두 상의 합은 $R^n$이다. $x$가 두 상에 모두 들면 $x = Ex$이고 $Ex = 0$이므로 $x = 0$이다. 부분가군의 내부 직합의 (3)에 의해 $R^n$은 두 상의 내부 직합이다.

(ii) $x_k = T_E(e_k)$이므로 $x_k \in \operatorname{Ran} T_E$이다. $f_j$는 $\operatorname{pr}_j$의 제한이므로 $(\operatorname{Ran} T_E)^\vee$의 원소이다. $x \in \operatorname{Ran} T_E$이면 (i)과 환 위의 행렬의 곱과 전치의 (1)에 의해
$$
x = Ex = \sum_{k=1}^{n} f_k(x)\,x_k
$$
이므로 쌍대기저 쌍이고, (1)의 (i)에 의해 $\operatorname{Ran} T_E$는 사영 가군이다. $f_j(x_k)$는 $E$의 $k$번째 열의 $j$번째 성분이므로 그 행렬은 $E$이다.

**4의 증명.** $P \cong \operatorname{Ran} T_E$이면 (3)의 (ii)와 유한생성 사영 가군의 (2)에 의해 $P$는 사영 가군이다. 거꾸로 $P$가 사영 가군이라 하자. $n$이 자연수이고 $x_1, \dots, x_n$이 $P$를 생성하면 (1)의 (iii)과 (2)의 (ii)가 $E \in M_{n \times n}(R)$를 준다. 생성하는 열은 있고, 그 길이가 $0$이면 $P$는 영가군이므로 길이 $1$인 열 $0_P$로도 생성된다. 따라서 그런 자연수 $n$이 있다.

**5의 증명.** $\alpha : \operatorname{Ran} T_E \to \operatorname{Ran} T_F$가 동형사상이라 하자. 자유 가군 사이 준동형의 행렬의 (1)의 (ii)에 의해, 모든 $x \in R^n$에서 $Ax = \alpha(Ex)$인 $A \in M_{m \times n}(R)$와 모든 $y \in R^m$에서 $By = \alpha^{-1}(Fy)$인 $B \in M_{n \times m}(R)$가 있다. (3)의 (i)에 의해 $\operatorname{Ran} T_F$의 원소는 $F$를 곱해도 그대로이고 $\operatorname{Ran} T_E$의 원소는 $E$를 곱해도 그대로이므로
$$
\begin{aligned}
BAx &= \alpha^{-1}(F\alpha(Ex)) \\
&= \alpha^{-1}(\alpha(Ex)) = Ex, \\
ABy &= \alpha(E\alpha^{-1}(Fy)) \\
&= \alpha(\alpha^{-1}(Fy)) = Fy
\end{aligned}
$$
이다. 환 위의 행렬의 곱과 전치의 (2)에 의해 $BA = E$, $AB = F$이다.

거꾸로 $BA = E$, $AB = F$라 하자. $x \in \operatorname{Ran} T_E$이면 $x = Ex = BAx$이므로 $Ax = ABAx = F(Ax) \in \operatorname{Ran} T_F$이다. $y \in \operatorname{Ran} T_F$이면 $y = Fy = ABy$이므로 $By = BABy = E(By) \in \operatorname{Ran} T_E$이다. 따라서 $x$를 $Ax$로, $y$를 $By$로 보내는 두 $R$-준동형 $\operatorname{Ran} T_E \to \operatorname{Ran} T_F$, $\operatorname{Ran} T_F \to \operatorname{Ran} T_E$가 정해지고, $BAx = x$, $ABy = y$이므로 서로의 역함수이다.

**6의 증명.** (i) $f \in P^\vee$이면 $\eta_P(x_k)(f) = f(x_k)$이므로 (1)의 (ii)의 등식은 $f = \sum_{k=1}^{n} \eta_P(x_k)(f)\,f_k$이다. 이것이 $P^\vee$의 쌍대기저 쌍의 조건이고, (1)의 (i)에 의해 $P^\vee$는 사영 가군이다.

(ii) 준동형의 가군의 (7)의 (iii)에 의해 $\eta_P$는 $R$-준동형이다. $\eta_P(x) = 0$이면 모든 $k$에서 $f_k(x) = 0$이므로 $x = \sum_{k=1}^{n} f_k(x)\,x_k = 0$이다. 따라서 $\eta_P$는 단사이다. $g \in P^{\vee\vee}$이면 $y = \sum_{k=1}^{n} g(f_k)\,x_k$로 둔다. 모든 $f \in P^\vee$에서
$$
\begin{aligned}
g(f) &= \sum_{k=1}^{n} f(x_k)\,g(f_k) \\
&= f(y) = \eta_P(y)(f)
\end{aligned}
$$
이므로 $g = \eta_P(y)$이고 $\eta_P$는 전사이다.

(iii) (i)의 쌍의 행렬의 $(j, k)$ 성분은 $\eta_P(x_j)(f_k) = f_k(x_j)$이고, 이것은 $E$의 $(k, j)$ 성분이다. 따라서 그 행렬은 $E^T$이다. 이제 $E \in M_{n \times n}(R)$가 멱등행렬이고 $\mu : \operatorname{Ran} T_E \to P$가 동형사상이라 하자. (3)의 (ii)의 쌍 $x_1, \dots, x_n$과 $f_1, \dots, f_n$에 대하여 $\mu(x_1), \dots, \mu(x_n)$과 $f_1 \circ \mu^{-1}, \dots, f_n \circ \mu^{-1}$은 $P$의 쌍대기저 쌍이고, $(f_j \circ \mu^{-1})(\mu(x_k)) = f_j(x_k)$이므로 그 행렬도 $E$이다. 앞에서 보인 것과 (2)의 (ii)를 $P^\vee$의 쌍에 쓰면 $E^T$는 멱등행렬이고 $P^\vee \cong \operatorname{Ran} T_{E^T}$이다.
:::

## 예시와 반례

:::example[기저가 없는 가군의 쌍대기저 쌍]
$R = \mathbb{Z}_6$([[ring-examples|환의 예]]의 (3))이고 $P = \{[0], [2], [4]\}$라 합시다. $x_1 = [4]$와 $f_1(x) = x$로 정한 $f_1 : P \to \mathbb{Z}_6$은 길이 $1$인 쌍대기저 쌍입니다. $[4][2] = [2]$이고 $[4][4] = [4]$이므로 모든 $x \in P$에서 $f_1(x)\,x_1 = [4]x = x$입니다. $[3]x_1 = [0]$이므로 $x_1$은 기저가 아닙니다. 이 쌍의 행렬은 성분이 $f_1(x_1) = [4]$ 하나인 $1 \times 1$ 행렬이고, $[4][4] = [4]$이므로 멱등행렬입니다. $I_1 - E$의 성분은 $[1] - [4] = [3]$이고, 그 상은 $\{[0], [3]\}$을 $R^1$ 안에 옮긴 것입니다.
:::

:::example[정수 성분의 멱등행렬과 자리의 약속]
$R = \mathbb{Z}$이고
$$
E = \begin{pmatrix} 3 & -6 \\ 1 & -2 \end{pmatrix}
$$
이라 하면 $EE = E$입니다. (3)의 (ii)의 쌍은 두 열 $x_1 = (3, 1)$, $x_2 = (-6, -2)$와 성분을 읽는 두 준동형 $f_1$, $f_2$입니다. $x_2 = -2x_1$이므로 $\operatorname{Ran} T_E = \mathbb{Z}(3, 1)$이고, $x_1, x_2$는 이 가군을 생성하지만 기저가 아닙니다.

$x = (3t, t)$이면 $f_1(x) = 3t$, $f_2(x) = t$이고 $3t(3, 1) + t(-6, -2) = (3t, t)$이므로 $x$가 되돌아옵니다. $x_1$의 좌표 $(f_1(x_1), f_2(x_1)) = (3, 1)$은 $E$의 첫째 행 $(3, -6)$이 아니라 첫째 열입니다.
:::

:::counterexample[생성하지만 쌍대기저 쌍을 이루지 못하는 열]
$\mathbb{Z}$-가군 $\mathbb{Z}_2$는 $[1]$로 생성됩니다. 그런데 [[module-of-homomorphisms|준동형의 가군]]의 (5)의 (iii)에 의해 $(\mathbb{Z}_2)^\vee$는 영가군입니다. $f_1, \dots, f_n$이 모두 영 준동형이면 $\sum f_k(x)\,x_k$는 늘 $[0]$이므로 $[1]$을 되살릴 수 없습니다. (1)의 (iii)에서 $P$가 사영 가군이라는 가정이 빠진 경우입니다.
:::

## 확인 질문

:::check[$\mathbb{Z}$-가군 $\mathbb{Z}$를 생성하는 열 $2, 3$과 쌍대기저 쌍을 이루는 $f_1, f_2$는 하나로 정해지는가?]
아닙니다. $\mathbb{Z}^\vee$의 원소는 정수를 곱하는 사상이므로 $f_1(x) = ax$, $f_2(x) = bx$로 쓰면 조건은 $2a + 3b = 1$입니다. $(a, b) = (-1, 1)$과 $(2, -1)$이 모두 됩니다. 앞의 것의 행렬은 $\begin{pmatrix} -2 & -3 \\ 2 & 3 \end{pmatrix}$이고, 뒤의 것의 행렬은 $\begin{pmatrix} 4 & 6 \\ -2 & -3 \end{pmatrix}$입니다. 둘 다 멱등행렬이고 상은 모두 $\mathbb{Z}$와 동형입니다.
:::

:::check[크기가 다른 두 멱등행렬의 상이 동형일 수 있는가?]
있습니다. $E \in M_{n \times n}(R)$가 멱등행렬이면 $E$에 성분이 모두 $0$인 행 하나와 열 하나를 끝에 덧붙인 $F$도 멱등행렬입니다. $E$에 영인 행을 끝에 덧붙인 $A \in M_{(n+1) \times n}(R)$와 영인 열을 끝에 덧붙인 $B \in M_{n \times (n+1)}(R)$에서 $BA = EE = E$이고 $AB = F$이므로, (5)에 의해 두 상은 동형입니다.
:::
