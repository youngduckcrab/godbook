---
title: 파울리군
title_en: The Pauli Group
aliases: [Pauli group, n-qubit Pauli group, 파울리 군, weight of a Pauli operator, 파울리군의 원소의 무게, Pauli operator basis]
kind: proposition
field: quantum-theory
msc: ["81P73", "20C35"]
level: undergrad
summary: "n 큐비트의 자리마다 파울리 작용소나 항등사상을 놓고 1, i, −1, −i 를 곱한 작용소 전체가 군을 이룬다는 것을 보인다. 두 원소는 교환하거나 부호만 바뀌고, 상수를 뺀 원소들은 모든 작용소의 공간의 기저이다. 원소의 무게를 정하고, 자리 몇 개에만 작용하는 작용소가 그 자리 안의 원소들의 일차결합이라는 것을 증명한다."
requires: [quantum-register, joint-register, pauli-and-hadamard-operators, quantum-circuit, standard-bilinear-form-on-fn, hamming-weight, group, unitary-map, complex-adjoint-map, complex-self-adjoint-map, trace-of-linear-map-over-a-field, rank-one-operators, span-and-independence-over-a-field, dimension-over-a-field, number-of-elements-is-unique]
proof: full
sources:
  - ref: gottesman-quantum-error-correction
    loc: "2.1절, pp.3–4; 2.2절, p.7; 3.1절, p.12"
    checked: original
    note: "출처는 $n$ 큐비트의 파울리군을 $I, X, Y, Z$의 텐서곱에 $\\pm 1, \\pm i$를 곱한 $4^{n+1}$개의 원소로 정하고, 두 원소가 교환하거나 부호가 바뀐다는 것, 제곱이 $\\pm 1$이라는 것, 무게, 행렬의 공간을 생성한다는 것을 증명 없이 적는다. 이 항목은 $\\mathbb{Z}_2^n$의 두 원소로 원소를 적어 이것들을 증명한다. p.12 는 안정자의 원소를 두 이진 벡터로 적고 교환하는지를 심플렉틱 내적으로 판정한다. (2)의 (ii)가 그 판정이다. p.7 의 식 (35)에는 무게마다 파울리 오류를 센 합이 있고, 확인 질문 '$n$ 큐비트에서 상수를 빼고 센 무게 $w$인 원소는 몇 개일까요?'가 그 합의 한 항을 묻는다."
  - ref: watrous-quantum-information
    loc: "Lesson 14, Pauli operations and observables, pp.402–404; 14.2절, p.411"
    checked: original
    note: "출처는 상수를 곱하지 않은 텐서곱을 파울리 연산이라 부르고 같은 뜻의 무게를 정한다. 한 큐비트의 파울리군은 $X, Y, Z$가 생성하는 $16$개의 행렬의 모임으로 나온다. 예시 '자리마다는 교환하지 않아도 전체로는 교환하는 경우'의 $\\mathsf{X} \\otimes \\mathsf{X}$와 $\\mathsf{Z} \\otimes \\mathsf{Z}$는 p.404 에 나온다. p.411 은 두 파울리 연산이 교환하거나 부호가 바뀐다는 것을 쓴다."
  - ref: de-wolf-quantum-computing
    loc: "21.3절 Quantum errors, pp.184–185; 21장 연습문제 1, 2 (a), p.189, 8, pp.190–191"
    checked: original
    note: "p.185 는 $2^k \\times 2^k$ 행렬이 파울리 행렬 $k$개의 텐서곱들의 일차결합으로 한 가지로 쓰인다고 적는다((4)의 (iii)). 연습문제 2 의 (a)는 아다마르 행렬을 파울리 행렬의 일차결합으로 적게 한다. 연습문제 8 은 무게가 정해진 파울리 오류를 이진열로 적고 그 개수의 합이 든 부등식을 묻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, $\mathbb{Z}_2^n$, $e_x$, 작용소, $\mathsf{I}$는 [[quantum-register|레지스터와 상태공간]]의 것이고, 여러 인자의 $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], 자리에 놓은 작용소 $A_J$는 [[quantum-circuit|양자 회로와 게이트]]의 것이다. $b \cdot x \in \mathbb{Z}_2$는 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 것이고, 해밍 무게는 [[hamming-weight|해밍 무게]], 군은 [[group|군]], 유니터리 사상은 [[unitary-map|유니터리 사상]], 수반사상은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 자기수반은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], 기저가 되는 열은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 뜻이며, 원소의 개수는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

$n$은 자연수, $N = \{1, \dots, n\}$이고 이 항목의 작용소는 따로 말하지 않으면 $\mathcal{L}_n = L(\mathbb{C}^{\mathbb{Z}_2^n}, \mathbb{C}^{\mathbb{Z}_2^n})$의 원소이다. $s \in \mathbb{Z}_2$일 때 $(-1)^s$은 $s = 0$이면 $1$, $s = 1$이면 $-1$이고, $\mathsf{X}^s$은 $s = 0$이면 $\mathsf{I}$, $s = 1$이면 $\mathsf{X}$이다. $\mathsf{Z}^s$도 같다. $a, b \in \mathbb{Z}_2^n$에 대하여
$$
\begin{aligned}
\mathsf{X}^a &= \mathsf{X}^{a_1} \otimes \cdots \otimes \mathsf{X}^{a_n}, \\
\mathsf{Z}^b &= \mathsf{Z}^{b_1} \otimes \cdots \otimes \mathsf{Z}^{b_n}
\end{aligned}
$$
으로 둔다.

**파울리군.** 집합
$$
\begin{aligned}
\mathcal{P}_n = \{c\,\mathsf{X}^a\mathsf{Z}^b :{} & c \in \{1, i, -1, -i\}, \\
& a, b \in \mathbb{Z}_2^n\}
\end{aligned}
$$
을 $n$ 큐비트의 **파울리군**(Pauli group)이라 한다. 아래 (3)에 의해 합성을 연산으로 하는 군이고, $E \in \mathcal{P}_n$을 $c\,\mathsf{X}^a\mathsf{Z}^b$로 쓰는 방법은 하나뿐이다. $E \in \mathcal{P}_n$이 복소수 $\gamma$로 $E = \gamma\,\mathsf{I}$이면 $E$를 **스칼라**라 한다.

**무게.** $E = c\,\mathsf{X}^a\mathsf{Z}^b \in \mathcal{P}_n$일 때
$$
\operatorname{supp}(E) = \{j \in N : (a_j, b_j) \ne (0, 0)\}
$$
을 $E$의 **받침**(support), 그 원소의 개수 $\operatorname{wt}(E) = |\operatorname{supp}(E)|$를 $E$의 **무게**(weight)라 한다.

**자리의 집합에만 작용하는 작용소.** $D \subseteq N$이고 $T \in \mathcal{L}_n$이라 하자. $D = \emptyset$이면 $T$가 $\mathsf{I}$의 스칼라배일 때, $D \ne \emptyset$이면 $k = |D|$로 두고 상이 $D$인 단사 $J : \{1, \dots, k\} \to N$과 $A \in \mathcal{L}_k$가 있어 $T = A_J$일 때, $T$가 $D$에만 **작용한다**(acts only on $D$)고 한다.

다음이 성립한다. $a, b, a', b' \in \mathbb{Z}_2^n$이다.

1. (값) 모든 $x \in \mathbb{Z}_2^n$에서 $\mathsf{X}^a\mathsf{Z}^be_x = (-1)^{b \cdot x}e_{x + a}$이다. $\mathsf{X}^a\mathsf{Z}^b$는 $j$번째 인자가 $\mathsf{X}^{a_j}\mathsf{Z}^{b_j}$인 텐서곱이고, 이 인자는 $(a_j, b_j)$가 $(0, 0)$, $(1, 0)$, $(0, 1)$, $(1, 1)$일 때 차례로 $\mathsf{I}$, $\mathsf{X}$, $\mathsf{Z}$, $-i\,\mathsf{Y}$이다. 따라서 $\mathcal{P}_n$은 $\mathsf{I}$, $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$ 가운데서 고른 $n$개의 텐서곱에 $1$, $i$, $-1$, $-i$를 곱한 것 전체이다.
2. (곱과 수반)
   - (i) $(\mathsf{X}^a\mathsf{Z}^b)(\mathsf{X}^{a'}\mathsf{Z}^{b'}) = (-1)^{b \cdot a'}\,\mathsf{X}^{a + a'}\mathsf{Z}^{b + b'}$이고 $(\mathsf{X}^a\mathsf{Z}^b)^* = (-1)^{a \cdot b}\,\mathsf{X}^a\mathsf{Z}^b$이다.
   - (ii) $E = c\,\mathsf{X}^a\mathsf{Z}^b$와 $F = c'\,\mathsf{X}^{a'}\mathsf{Z}^{b'}$이 $\mathcal{P}_n$의 원소이면 $EF = (-1)^{a \cdot b' + a' \cdot b}\,FE$이다. 곧 $a \cdot b' + a' \cdot b = 0$이면 $EF = FE$이고, $1$이면 $EF = -FE$이다. $EF$는 $o$가 아니므로 둘 가운데 하나만 성립한다.
3. (군)
   - (i) $\mathcal{P}_n$은 합성을 연산으로 하는 군이고 $|\mathcal{P}_n| = 4^{n+1}$이다. 항등원은 $\mathsf{I}$이고, 원소는 모두 유니터리 사상이며, $E$의 역원은 $E^*$이다.
   - (ii) $E \in \mathcal{P}_n$이면 $E^2$은 $\mathsf{I}$이거나 $-\mathsf{I}$이다. $E^2 = \mathsf{I}$인 것은 정확히 $E$가 자기수반일 때, 곧 $E^* = E$일 때이고, $E^2 = -\mathsf{I}$인 것은 정확히 $E^* = -E$일 때이다.
   - (iii) $\mathcal{P}_n$의 스칼라는 $\mathsf{I}$, $i\,\mathsf{I}$, $-\mathsf{I}$, $-i\,\mathsf{I}$ 넷이다. $E \in \mathcal{P}_n$이 스칼라가 아니면 $EF = -FE$이고 무게가 $1$인 $F \in \mathcal{P}_n$이 있다.
4. (대각합과 기저)
   - (i) $\operatorname{tr}(\mathsf{X}^a\mathsf{Z}^b)$는 $a = b = 0$이면 $2^n$이고 아니면 $0$이다. 따라서 스칼라가 아닌 $E \in \mathcal{P}_n$의 대각합은 $0$이다.
   - (ii) $\operatorname{tr}\bigl((\mathsf{X}^a\mathsf{Z}^b)^*\,\mathsf{X}^{a'}\mathsf{Z}^{b'}\bigr)$은 $(a, b) = (a', b')$이면 $2^n$이고 아니면 $0$이다.
   - (iii) $4^n$개의 $\mathsf{X}^a\mathsf{Z}^b$는 $\mathcal{L}_n$의 기저를 이룬다. 곧 모든 $T \in \mathcal{L}_n$은 $T = \sum_{(a, b) \in \mathbb{Z}_2^n \times \mathbb{Z}_2^n} t(a, b)\,\mathsf{X}^a\mathsf{Z}^b$로 꼭 한 가지로 쓰이고 $t(a, b) = 2^{-n}\operatorname{tr}\bigl((\mathsf{X}^a\mathsf{Z}^b)^*\,T\bigr)$이다.
5. (무게) $E, F \in \mathcal{P}_n$이라 하자.
   - (i) $\operatorname{wt}(E) = 0$인 것은 정확히 $E$가 스칼라일 때이다. $\gamma \in \{1, i, -1, -i\}$이면 $\operatorname{wt}(\gamma E) = \operatorname{wt}(E^*) = \operatorname{wt}(E)$이다. $\mathsf{X}^a$과 $\mathsf{Z}^a$의 무게는 모두 $a$의 해밍 무게이다.
   - (ii) $\operatorname{supp}(EF) \subseteq \operatorname{supp}(E) \cup \operatorname{supp}(F)$이고 $\operatorname{wt}(EF) \le \operatorname{wt}(E) + \operatorname{wt}(F)$이다.
   - (iii) $s$, $t$가 $0$ 이상인 정수이고 $\operatorname{wt}(E) \le s + t$이면 $E = GH$, $\operatorname{wt}(G) \le s$, $\operatorname{wt}(H) \le t$인 $G, H \in \mathcal{P}_n$이 있다.
6. (자리의 집합에만 작용하는 작용소) $D \subseteq N$이고 $T \in \mathcal{L}_n$이라 하자. $T$가 $D$에만 작용하는 것은 정확히 $T$가 $\operatorname{supp}(\mathsf{X}^a\mathsf{Z}^b) \subseteq D$인 $\mathsf{X}^a\mathsf{Z}^b$들의 일차결합일 때이다. 따라서 $D$에만 작용하는 작용소 전체는 $\mathcal{L}_n$의 부분공간이고, 그 수반과 합성도 $D$에만 작용하며, $D \subseteq D'$이면 $D'$에만 작용한다. $E \in \mathcal{P}_n$이 $D$에만 작용하는 것은 정확히 $\operatorname{supp}(E) \subseteq D$일 때이다.
:::

:::english
Registers, $\mathbb{Z}_2^n$, $e_x$, operators, $\mathsf{I}$, tensor products of several factors, $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$, the placed operator $A_J$, the form $b \cdot x \in \mathbb{Z}_2$, Hamming weight, groups, unitary maps, adjoints, self-adjointness and traces are as in their entries.

Let $n$ be a natural number, $N = \{1, \dots, n\}$ and $\mathcal{L}_n = L(\mathbb{C}^{\mathbb{Z}_2^n}, \mathbb{C}^{\mathbb{Z}_2^n})$. For $s \in \mathbb{Z}_2$, $(-1)^s$ is $1$ or $-1$, and $\mathsf{X}^s$ is $\mathsf{I}$ or $\mathsf{X}$, according as $s = 0$ or $s = 1$; similarly for $\mathsf{Z}^s$. For $a, b \in \mathbb{Z}_2^n$ put $\mathsf{X}^a = \mathsf{X}^{a_1} \otimes \cdots \otimes \mathsf{X}^{a_n}$ and $\mathsf{Z}^b = \mathsf{Z}^{b_1} \otimes \cdots \otimes \mathsf{Z}^{b_n}$.

**The Pauli group.** The set $\mathcal{P}_n = \{c\,\mathsf{X}^a\mathsf{Z}^b : c \in \{1, i, -1, -i\},\ a, b \in \mathbb{Z}_2^n\}$ is the **Pauli group** on $n$ qubits. By (3) it is a group under composition, and the expression $c\,\mathsf{X}^a\mathsf{Z}^b$ of an element is unique. An element of the form $\gamma\,\mathsf{I}$ is called a **scalar**.

**Weight.** For $E = c\,\mathsf{X}^a\mathsf{Z}^b \in \mathcal{P}_n$, the set $\operatorname{supp}(E) = \{j \in N : (a_j, b_j) \ne (0, 0)\}$ is the **support** of $E$ and $\operatorname{wt}(E) = |\operatorname{supp}(E)|$ is its **weight**.

**Operators acting only on a set of positions.** Let $D \subseteq N$ and $T \in \mathcal{L}_n$. We say that $T$ **acts only on** $D$ if $D = \emptyset$ and $T$ is a scalar multiple of $\mathsf{I}$, or if $D \ne \emptyset$ and, with $k = |D|$, there are an injection $J : \{1, \dots, k\} \to N$ with image $D$ and $A \in \mathcal{L}_k$ such that $T = A_J$.

The following hold for $a, b, a', b' \in \mathbb{Z}_2^n$.

1. (Values) $\mathsf{X}^a\mathsf{Z}^be_x = (-1)^{b \cdot x}e_{x + a}$ for all $x \in \mathbb{Z}_2^n$. $\mathsf{X}^a\mathsf{Z}^b$ is the tensor product with $j$-th factor $\mathsf{X}^{a_j}\mathsf{Z}^{b_j}$, which is $\mathsf{I}$, $\mathsf{X}$, $\mathsf{Z}$, $-i\,\mathsf{Y}$ when $(a_j, b_j)$ is $(0, 0)$, $(1, 0)$, $(0, 1)$, $(1, 1)$ respectively. Hence $\mathcal{P}_n$ consists of the tensor products of $n$ operators chosen from $\mathsf{I}$, $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$, multiplied by $1$, $i$, $-1$ or $-i$.
2. (Products and adjoints)
   - (i) $(\mathsf{X}^a\mathsf{Z}^b)(\mathsf{X}^{a'}\mathsf{Z}^{b'}) = (-1)^{b \cdot a'}\,\mathsf{X}^{a + a'}\mathsf{Z}^{b + b'}$ and $(\mathsf{X}^a\mathsf{Z}^b)^* = (-1)^{a \cdot b}\,\mathsf{X}^a\mathsf{Z}^b$.
   - (ii) If $E = c\,\mathsf{X}^a\mathsf{Z}^b$ and $F = c'\,\mathsf{X}^{a'}\mathsf{Z}^{b'}$ are in $\mathcal{P}_n$, then $EF = (-1)^{a \cdot b' + a' \cdot b}\,FE$. That is, $EF = FE$ if $a \cdot b' + a' \cdot b = 0$ and $EF = -FE$ if it is $1$. Since $EF \ne o$, only one of the two holds.
3. (The group)
   - (i) $\mathcal{P}_n$ is a group under composition and $|\mathcal{P}_n| = 4^{n+1}$. Its identity is $\mathsf{I}$, its elements are unitary, and the inverse of $E$ is $E^*$.
   - (ii) For $E \in \mathcal{P}_n$, $E^2$ is $\mathsf{I}$ or $-\mathsf{I}$. $E^2 = \mathsf{I}$ exactly when $E$ is self-adjoint, that is, $E^* = E$, and $E^2 = -\mathsf{I}$ exactly when $E^* = -E$.
   - (iii) The scalars of $\mathcal{P}_n$ are $\mathsf{I}$, $i\,\mathsf{I}$, $-\mathsf{I}$, $-i\,\mathsf{I}$. If $E \in \mathcal{P}_n$ is not a scalar, there is $F \in \mathcal{P}_n$ of weight $1$ with $EF = -FE$.
4. (Traces and a basis)
   - (i) $\operatorname{tr}(\mathsf{X}^a\mathsf{Z}^b)$ is $2^n$ if $a = b = 0$ and $0$ otherwise. Hence every nonscalar $E \in \mathcal{P}_n$ has trace $0$.
   - (ii) $\operatorname{tr}((\mathsf{X}^a\mathsf{Z}^b)^*\,\mathsf{X}^{a'}\mathsf{Z}^{b'})$ is $2^n$ if $(a, b) = (a', b')$ and $0$ otherwise.
   - (iii) The $4^n$ operators $\mathsf{X}^a\mathsf{Z}^b$ form a basis of $\mathcal{L}_n$. That is, every $T \in \mathcal{L}_n$ is uniquely of the form $T = \sum_{(a, b)} t(a, b)\,\mathsf{X}^a\mathsf{Z}^b$, and $t(a, b) = 2^{-n}\operatorname{tr}((\mathsf{X}^a\mathsf{Z}^b)^*\,T)$.
5. (Weights) Let $E, F \in \mathcal{P}_n$.
   - (i) $\operatorname{wt}(E) = 0$ exactly when $E$ is a scalar. For $\gamma \in \{1, i, -1, -i\}$, $\operatorname{wt}(\gamma E) = \operatorname{wt}(E^*) = \operatorname{wt}(E)$. The weights of $\mathsf{X}^a$ and $\mathsf{Z}^a$ are the Hamming weight of $a$.
   - (ii) $\operatorname{supp}(EF) \subseteq \operatorname{supp}(E) \cup \operatorname{supp}(F)$ and $\operatorname{wt}(EF) \le \operatorname{wt}(E) + \operatorname{wt}(F)$.
   - (iii) If $s$, $t$ are nonnegative integers with $\operatorname{wt}(E) \le s + t$, there are $G, H \in \mathcal{P}_n$ with $E = GH$, $\operatorname{wt}(G) \le s$, $\operatorname{wt}(H) \le t$.
6. (Operators acting only on a set of positions) Let $D \subseteq N$ and $T \in \mathcal{L}_n$. $T$ acts only on $D$ exactly when it is a linear combination of the $\mathsf{X}^a\mathsf{Z}^b$ with $\operatorname{supp}(\mathsf{X}^a\mathsf{Z}^b) \subseteq D$. Hence the operators acting only on $D$ form a subspace of $\mathcal{L}_n$, their adjoints and compositions act only on $D$, and they act only on $D'$ if $D \subseteq D'$. An element $E \in \mathcal{P}_n$ acts only on $D$ exactly when $\operatorname{supp}(E) \subseteq D$.
:::

## 직관

큐비트에 생길 수 있는 오류는 끝없이 많습니다. 하지만 한 큐비트의 작용소는 모두 $\mathsf{I}$, $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$ 네 개의 일차결합입니다. 큐비트가 여러 개여도 자리마다 넷 가운데 하나를 놓은 텐서곱들이면 충분합니다. 그래서 오류에 관한 물음을 유한 개의 작용소에 관한 물음으로 바꿀 수 있습니다.

이 작용소들은 계산도 쉽습니다. $\mathsf{X}^a$은 비트열에 $a$를 더하고 $\mathsf{Z}^b$는 부호를 붙입니다. 둘의 순서를 바꾸면 많아야 부호 하나가 달라지므로, 작용소의 곱셈이 $\mathbb{Z}_2^n$의 덧셈과 부호의 계산으로 바뀝니다. 어떤 두 원소가 교환하는지도 $\mathbb{Z}_2$에서 더해 보면 압니다.

무게는 항등사상이 아닌 것이 놓인 자리의 개수입니다. 오류가 큐비트 몇 개에 생겼는지를 재는 수로 쓰입니다.

## 증명

:::idea
$\mathsf{X}^a\mathsf{Z}^be_x$의 값을 구하면 곱의 식이 나오고, 나머지는 그 식에서 나온다. 기저라는 것은 $\operatorname{tr}(P^*Q)$로 서로 다른 둘을 가려내어 일차독립을 보이고 개수를 차원과 견준다.
:::

:::hint
$\mathsf{Z}^b\mathsf{X}^{a'} = (-1)^{b \cdot a'}\,\mathsf{X}^{a'}\mathsf{Z}^b$이다.
:::

:::hint
(6)에서는 작은 레지스터의 $\mathsf{X}^a\mathsf{Z}^b$를 자리 $J$에 놓으면 나머지 자리에 $0$을 채운 $\mathsf{X}^{\hat{a}}\mathsf{Z}^{\hat{b}}$이 된다.
:::

:::proof
이 증명에서 합친 레지스터와 텐서곱을 **J**, 양자 회로와 게이트를 **Q**로 줄여 쓴다.

**(1)** 큐비트에서 $\mathsf{X}^se_y = e_{y + s}$이고 $\mathsf{Z}^te_y = (-1)^{ty}e_y$이다($s, t, y \in \mathbb{Z}_2$). J 의 (7)의 (i), (ii)에 의해 $\mathsf{X}^ae_x = e_{x + a}$이고 $\mathsf{Z}^be_x = (-1)^{b \cdot x}e_x$이므로 첫 식이 성립한다. J 의 (7)의 (ii)에 의해 $\mathsf{X}^a\mathsf{Z}^b$의 $j$번째 인자는 $\mathsf{X}^{a_j}\mathsf{Z}^{b_j}$이다. 파울리 작용소와 아다마르 작용소의 (2)에 의해 $\mathsf{Y} = i\,\mathsf{X}\mathsf{Z}$, 곧 $\mathsf{X}\mathsf{Z} = -i\,\mathsf{Y}$이다. 인자의 상수를 앞으로 꺼내면 마지막 문장이 나온다.

**(2)** (i) (1)에 의해 $\mathsf{Z}^b\mathsf{X}^{a'}e_x = (-1)^{b \cdot (x + a')}e_{x + a'} = (-1)^{b \cdot a'}\,\mathsf{X}^{a'}\mathsf{Z}^be_x$이고, $\mathsf{X}^a\mathsf{X}^{a'} = \mathsf{X}^{a + a'}$, $\mathsf{Z}^b\mathsf{Z}^{b'} = \mathsf{Z}^{b + b'}$이다. 이것으로 첫 식이 나온다. $\mathsf{X}$와 $\mathsf{Z}$는 자기수반이므로 J 의 (7)의 (ii)에 의해 $\mathsf{X}^a$과 $\mathsf{Z}^b$도 그렇고, $(\mathsf{X}^a\mathsf{Z}^b)^* = \mathsf{Z}^b\mathsf{X}^a = (-1)^{b \cdot a}\,\mathsf{X}^a\mathsf{Z}^b$이다.

(ii) (i)에 의해 $EF$와 $FE$는 $cc'\,\mathsf{X}^{a + a'}\mathsf{Z}^{b + b'}$에 각각 $(-1)^{b \cdot a'}$과 $(-1)^{b' \cdot a}$을 곱한 것이다. $E$와 $F$는 동형사상이므로 $EF \ne o$이고, $EF = FE = -FE$일 수는 없다.

**(3)** (i) $-1 \in \{1, i, -1, -i\}$이고 이 집합은 곱과 켤레에 닫혀 있으므로, (2)의 (i)에 의해 $\mathcal{P}_n$은 합성과 수반에 닫혀 있다. $\mathsf{X}$와 $\mathsf{Z}$는 유니터리 사상이므로 J 의 (7)의 (iv)와 유니터리 사상의 (8), (9)에 의해 $\mathcal{P}_n$의 원소는 모두 유니터리 사상이고, 레지스터와 상태공간의 (3)의 (ii)에 의해 $E^{-1} = E^*$이다. 합성은 결합법칙을 만족하고 $\mathsf{I} \in \mathcal{P}_n$이므로 $\mathcal{P}_n$은 군이다.

$c\,\mathsf{X}^a\mathsf{Z}^b = c'\,\mathsf{X}^{a'}\mathsf{Z}^{b'}$이라 하자. 모든 $x$에서 $c(-1)^{b \cdot x}e_{x + a} = c'(-1)^{b' \cdot x}e_{x + a'}$이므로 $a = a'$이고, $x = 0$에서 $c = c'$이다. 따라서 모든 $x$에서 $(b + b') \cdot x = 0$이고, Fⁿ 의 표준 쌍선형 형식의 (2)의 (ii)에 의해 $b = b'$이다. 그러므로 원소의 개수는 $4 \cdot 2^n \cdot 2^n = 4^{n+1}$이다.

(ii) $E = c\,\mathsf{X}^a\mathsf{Z}^b$이면 (2)의 (i)에 의해 $E^2 = \varepsilon\,\mathsf{I}$이고 $\varepsilon = c^2(-1)^{a \cdot b} \in \{1, -1\}$이다. 양쪽의 왼쪽에 $E^*$를 곱하면 $E = \varepsilon E^*$, 곧 $E^* = \varepsilon E$이다. $E \ne -E$이므로 두 문장이 나온다.

(iii) 표현이 하나뿐이므로 $c\,\mathsf{X}^a\mathsf{Z}^b = \gamma\,\mathsf{I}$이면, $e_0$에서의 값에서 $a = 0$, $\gamma = c$이고 $b = 0$이다. $E = c\,\mathsf{X}^a\mathsf{Z}^b$가 스칼라가 아니면 $a_j = 1$이거나 $b_j = 1$인 $j$가 있다. $\delta_j \in \mathbb{Z}_2^n$을 $j$번째 성분만 $1$인 원소라 하자. $a_j = 1$이면 $F = \mathsf{Z}^{\delta_j}$, 아니면 $F = \mathsf{X}^{\delta_j}$로 두면 (2)의 (ii)의 지수가 $1$이고 $F$의 무게는 $1$이다.

**(4)** (i) J 의 (7)의 (iii)에 의해 $\operatorname{tr}(\mathsf{X}^a\mathsf{Z}^b) = \prod_{j \in N} \operatorname{tr}(\mathsf{X}^{a_j}\mathsf{Z}^{b_j})$이고, 파울리 작용소와 아다마르 작용소의 (4)에 의해 인자는 $(a_j, b_j) = (0, 0)$이면 $2$, 아니면 $0$이다.

(ii) (2)의 (i)에 의해 $(\mathsf{X}^a\mathsf{Z}^b)^*\,\mathsf{X}^{a'}\mathsf{Z}^{b'}$은 $\mathsf{X}^{a + a'}\mathsf{Z}^{b + b'}$에 $1$이나 $-1$을 곱한 것이다. $(a, b) \ne (a', b')$이면 (i)에 의해 대각합이 $0$이고, 같으면 유니터리 사상이므로 $\mathsf{I}$의 대각합 $2^n$이다.

(iii) $T = \sum_{(a, b)} t(a, b)\,\mathsf{X}^a\mathsf{Z}^b$이면 (ii)에 의해 $\operatorname{tr}((\mathsf{X}^a\mathsf{Z}^b)^*T) = 2^n\,t(a, b)$이다. 특히 $T = o$이면 계수가 모두 $0$이므로 $4^n$개의 $\mathsf{X}^a\mathsf{Z}^b$는 일차독립이다. [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (4)에 의해 $\mathcal{L}_n$은 $4^n$개의 $e_ye_x^*$로 생성되므로 [[dimension-over-a-field|체 위의 차원]]의 (5)의 (iv)에 의해 길이가 $4^n$보다 큰 열은 일차종속이다. 어떤 $T$가 $\mathsf{X}^a\mathsf{Z}^b$들의 생성에 없다면 덧붙인 열이 일차독립이 되어([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (4)의 (i)) 모순이다.

**(5)** (i) 정의와 (3)의 (iii)에서 나온다. $E^*$는 $E$에 $1$이나 $-1$을 곱한 것이다.

(ii) $EF$의 지수는 $a + a'$과 $b + b'$이므로, $j$번째 성분이 $(0, 0)$이 아니면 $(a_j, b_j)$나 $(a'_j, b'_j)$가 $(0, 0)$이 아니다.

(iii) $E = c\,\mathsf{X}^a\mathsf{Z}^b$라 하자. $\operatorname{supp}(E)$를 원소가 각각 $s$개 이하, $t$개 이하인 서로소인 두 집합 $S$, $S'$으로 나눈다. $a$, $b$의 $S$ 밖의 성분을 $0$으로 바꾼 것을 $a^1$, $b^1$, $S'$ 밖의 성분을 $0$으로 바꾼 것을 $a^2$, $b^2$이라 하면 $a = a^1 + a^2$, $b = b^1 + b^2$이고 $b^1 \cdot a^2 = 0$이다. (2)의 (i)에 의해 $G = c\,\mathsf{X}^{a^1}\mathsf{Z}^{b^1}$, $H = \mathsf{X}^{a^2}\mathsf{Z}^{b^2}$이면 $GH = E$이다.

**(6)** $D = \emptyset$이면 받침이 $\emptyset$인 $\mathsf{X}^a\mathsf{Z}^b$는 $\mathsf{I}$뿐이므로 맞다. $D \ne \emptyset$이라 하고 상이 $D$인 단사 $J : \{1, \dots, k\} \to N$을 아무것이나 하나 잡자. $a, b \in \mathbb{Z}_2^k$에 대하여 $\hat{a}, \hat{b} \in \mathbb{Z}_2^n$을 $J(j)$번째 성분이 $a_j$, $b_j$이고 $D$ 밖의 성분이 $0$인 것으로 두면
$$
(\mathsf{X}^a\mathsf{Z}^b)_J = \mathsf{X}^{\hat{a}}\mathsf{Z}^{\hat{b}}
$$
이다. 실제로 $x \in \mathbb{Z}_2^n$일 때 $\mathsf{X}^a\mathsf{Z}^be_{x \circ J} = (-1)^{b \cdot (x \circ J)}e_{x \circ J + a}$이므로 Q 의 (1)의 (i)에 의해 왼쪽은 $e_x$를 $(-1)^{\hat{b} \cdot x}e_{x + \hat{a}}$로 보낸다. 이것은 (1)에 의해 오른쪽의 값이다.

$A \in \mathcal{L}_k$를 (4)의 (iii)으로 전개하고 Q 의 (1)의 (ii)를 쓰면 $A_J$는 $\mathsf{X}^{\hat{a}}\mathsf{Z}^{\hat{b}}$들의 일차결합이고 이들의 받침은 $D$에 들어 있다. 거꾸로 받침이 $D$에 들어 있는 $\mathsf{X}^{a'}\mathsf{Z}^{b'}$은 모두 어떤 $\mathsf{X}^{\hat{a}}\mathsf{Z}^{\hat{b}}$이므로, 이들의 일차결합은 같은 계수로 만든 $A$의 $A_J$이다. 이것으로 첫 문장이 증명된다. 둘째 문장은 (2)의 (i)과 (5)의 (ii)에서, 셋째 문장은 (4)의 (iii)에서 표현이 하나뿐인 데서 나온다.
:::

## 예시와 반례

:::example[세 큐비트의 원소]
$n = 3$이고 $a = 110$, $b = 011$이면 $\mathsf{X}^a\mathsf{Z}^b = \mathsf{X} \otimes \mathsf{X}\mathsf{Z} \otimes \mathsf{Z} = -i\,\mathsf{X} \otimes \mathsf{Y} \otimes \mathsf{Z}$입니다. 무게는 $3$입니다. $a \cdot b = 1$이므로 $(\mathsf{X}^a\mathsf{Z}^b)^2 = -\mathsf{I}$이고, $i$를 곱한 $\mathsf{X} \otimes \mathsf{Y} \otimes \mathsf{Z}$는 자기수반이며 제곱이 $\mathsf{I}$입니다.
:::

:::example[자리마다는 교환하지 않아도 전체로는 교환하는 경우]
$\mathsf{X}$와 $\mathsf{Z}$는 $\mathsf{X}\mathsf{Z} = -\mathsf{Z}\mathsf{X}$입니다. 두 큐비트의 $\mathsf{X} \otimes \mathsf{X}$와 $\mathsf{Z} \otimes \mathsf{Z}$에서는 (2)의 (ii)의 지수가 $1 + 1 = 0$이므로 둘이 교환합니다. 부호가 바뀌는 자리의 개수가 짝수이면 교환합니다.
:::

:::counterexample[상수를 빼면 군이 되지 않는다는 것을 보이는 두 원소]
상수 없이 $\mathsf{X}^a\mathsf{Z}^b$만 모은 집합은 합성에 닫혀 있지 않습니다. $n = 1$에서 $\mathsf{Z}\mathsf{X} = -\mathsf{X}\mathsf{Z}$는 그 집합에 없습니다. $1$과 $-1$만 곱한 것은 군이 되지만 $\mathsf{Y} = i\,\mathsf{X}\mathsf{Z}$가 빠집니다.
:::

:::counterexample[텐서곱이 아닌 유니터리 사상]
$\tfrac{1}{\sqrt{2}}(\mathsf{X} \otimes \mathsf{I} + \mathsf{Z} \otimes \mathsf{I}) = \mathsf{H} \otimes \mathsf{I}$는 유니터리 사상이지만 $\mathcal{P}_2$의 원소가 아닙니다. (4)의 (iii)의 계수가 두 개나 $0$이 아니기 때문입니다. 첫째 자리에만 작용하므로 (6)대로 받침이 $\{1\}$에 들어 있는 원소들의 일차결합입니다.
:::

## 확인 질문

:::check[$n$ 큐비트에서 상수를 빼고 센 무게 $w$인 원소는 몇 개일까요?]
$\binom{n}{w}3^w$개입니다. 받침을 고르고, 그 자리마다 $(0, 0)$이 아닌 $(a_j, b_j)$를 셋 가운데 하나씩 고릅니다. 예컨대 $n = 9$에서 무게가 $1$ 이하인 것은 $1 + 27 = 28$개입니다.
:::

:::check[$\mathcal{P}_n$의 모든 원소와 교환하는 원소는 무엇일까요?]
스칼라 넷입니다. 스칼라는 모든 작용소와 교환하고, 스칼라가 아닌 원소에는 (3)의 (iii)에 의해 교환하지 않는 무게 $1$인 원소가 있습니다.
:::
