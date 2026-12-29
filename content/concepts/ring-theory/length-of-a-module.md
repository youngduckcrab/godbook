---
title: 가군의 길이
title_en: Length of a Module
aliases: [유한 길이인 가군, 가군의 조르당–횔더 정리, length of a module, module of finite length]
kind: theorem
field: ring-theory
msc: ["13C13", "13C05"]
level: undergrad
summary: 조성열이 있는 가군에서는 모든 조성열의 길이가 같고 어떤 부분가군의 사슬도 그보다 길지 않다. 이 수를 가군의 길이라 하며, 부분가군의 길이와 몫가군의 길이를 더한 것이 전체의 길이이다.
requires: [ring, field, module, submodule, generated-submodule, quotient-module, ideal, maximal-and-prime-ideals, second-and-third-isomorphism-theorems-for-modules, restriction-of-scalars, cyclic-module-and-annihilator, monic-relation-of-an-endomorphism, dimension-over-a-field, composition-series-of-a-module]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Length, Definition 02LY, algebra.tex:12356–12372; 정의 뒤의 글, algebra.tex:12374–12384; Lemma 00IV, algebra.tex:12400–12425; Lemma 00IX, algebra.tex:12451–12464; Lemma 00IY, algebra.tex:12466–12481; Lemma 00J2, algebra.tex:12523–12550"
    checked: original
    note: "출처는 길이를 부분가군의 사슬의 길이의 상한으로 정하고, 유한하지 않은 길이도 값으로 허락한다. 이 항목은 조성열이 있는 가군에만 길이를 정하고, (1)에서 조성열의 길이가 출처의 상한과 같음을 보인다. (3)은 Lemma 00IV, (5)의 (ii)와 (iii)은 Lemma 00IX 의 전사인 경우와 Lemma 00IY 에 해당한다. (1)의 증명은 조성열의 가장 짧은 길이가 진부분가군에서 줄어든다는 것을 쓰고, Lemma 00IV 의 증명은 사슬을 부분가군과 몫가군으로 나누어 걸음 수를 센다. (1)에서 길이가 1 인 것과 단순 가군인 것이 같다는 말은 Lemma 00J2 의 (1)과 (2)이다. (2)의 앞 문장은 출처가 정의 뒤의 글에서 길이가 유한하면 모든 사슬을 극대 사슬로 세분할 수 있다고 적은 것이다. 반례 '스칼라를 줄이면 길이가 달라질 수 있다'는 Lemma 00IX 의 부등식 length_R(M) ≥ length_S(M) 이 등호가 아닌 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 차원을 말하던 설명을 높이의 말로 고치고 반례를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이고 $M$이 $R$-[[module|가군]]이라 하자. 단순 가군, 부분가군의 사슬과 그 세분, 조성열은 [[composition-series-of-a-module|단순 가군과 가군의 조성열]]의 것이다. 조성열을 갖는 가군을 **유한 길이인 가군**(module of finite length)이라 한다.

1. (조성열의 길이는 하나) $M$이 길이 $n$인 조성열을 가지면, $M$의 모든 부분가군의 사슬의 길이는 $n$ 이하이고 $M$의 모든 조성열의 길이는 $n$이다. 이 $n$을 $M$의 **길이**(length)라 하고 $\operatorname{len}_R M$으로 쓴다. $\operatorname{len}_R M = 0$인 것은 정확히 $M = \{0_M\}$일 때이고, $\operatorname{len}_R M = 1$인 것은 정확히 $M$이 단순 가군일 때이다.
2. (세분) $M$이 유한 길이이면 $M$의 모든 부분가군의 사슬은 조성열인 세분을 갖는다. 길이가 $\operatorname{len}_R M$인 부분가군의 사슬은 조성열이다.
3. (부분가군과 몫가군) $N$이 $M$의 [[submodule|부분가군]]이라 하자. $M$이 유한 길이인 것은 정확히 $N$과 [[quotient-module|몫가군]] $M/N$이 모두 유한 길이일 때이다. 이때
   $$
   \begin{aligned}
   \operatorname{len}_R M &= \operatorname{len}_R N \\
   &\quad + \operatorname{len}_R(M/N)
   \end{aligned}
   $$
   이다.
4. (길이가 같으면 같다) $M$이 유한 길이이고 $N$이 $M$의 부분가군이면 $\operatorname{len}_R N \le \operatorname{len}_R M$이고, 등호가 성립하는 것은 정확히 $N = M$일 때이다.
5. (동형과 스칼라)
   - (i) $M$이 유한 길이이고 $M \cong M'$이면 $M'$도 유한 길이이고 $\operatorname{len}_R M' = \operatorname{len}_R M$이다.
   - (ii) $I$가 $R$의 진[[ideal|아이디얼]]이고 $I \subseteq \operatorname{Ann}_R(M)$이라 하자([[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]). $M$이 $R$-가군으로 유한 길이인 것은 정확히 $R/I$-가군으로 유한 길이일 때이고, 이때 $\operatorname{len}_R M = \operatorname{len}_{R/I} M$이다.
   - (iii) $\mathfrak{m}$이 $R$의 [[maximal-and-prime-ideals|극대 아이디얼]]이고 $\mathfrak{m}M = \{0_M\}$이라 하자($\mathfrak{m}M$은 [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 것이다). 다음은 서로 같다: $M$이 유한 길이이다, $M$이 체 $R/\mathfrak{m}$ 위에서 유한차원이다, $M$이 [[generated-submodule|유한생성]] $R$-가군이다. 이때 $\operatorname{len}_R M = \dim_{R/\mathfrak{m}} M$이다.
6. (열이 멈춘다) $M$이 유한 길이이고, 자연수 $j$마다 $M$의 부분가군 $M_j$가 정해져 있다고 하자. 모든 $j$에서 $M_j \subseteq M_{j+1}$이거나 모든 $j$에서 $M_{j+1} \subseteq M_j$이면, $j \ge k$인 모든 $j$에서 $M_j = M_k$인 자연수 $k$가 있다.
:::

:::english
Let $R$ be a commutative ring with identity and let $M$ be an $R$-module. Simple modules, chains of submodules and their refinements, and composition series are those of simple modules and composition series of modules. A module that has a composition series is called a **module of finite length**.

1. (Only one length) If $M$ has a composition series of length $n$, then every chain of submodules of $M$ has length at most $n$, and every composition series of $M$ has length $n$. This $n$ is called the **length** of $M$ and written $\operatorname{len}_R M$. We have $\operatorname{len}_R M = 0$ exactly when $M = \{0_M\}$, and $\operatorname{len}_R M = 1$ exactly when $M$ is simple.
2. (Refinement) If $M$ has finite length, every chain of submodules of $M$ has a refinement that is a composition series. A chain of submodules of length $\operatorname{len}_R M$ is a composition series.
3. (Submodules and quotients) Let $N$ be a submodule of $M$. $M$ has finite length exactly when both $N$ and the quotient module $M/N$ have finite length. In that case
   $$
   \begin{aligned}
   \operatorname{len}_R M &= \operatorname{len}_R N \\
   &\quad + \operatorname{len}_R(M/N).
   \end{aligned}
   $$
4. (Equal length means equal) If $M$ has finite length and $N$ is a submodule of $M$, then $\operatorname{len}_R N \le \operatorname{len}_R M$, with equality exactly when $N = M$.
5. (Isomorphism and scalars)
   - (i) If $M$ has finite length and $M \cong M'$, then $M'$ has finite length and $\operatorname{len}_R M' = \operatorname{len}_R M$.
   - (ii) Let $I$ be a proper ideal of $R$ with $I \subseteq \operatorname{Ann}_R(M)$. $M$ has finite length as an $R$-module exactly when it has finite length as an $R/I$-module, and then $\operatorname{len}_R M = \operatorname{len}_{R/I} M$.
   - (iii) Let $\mathfrak{m}$ be a maximal ideal of $R$ with $\mathfrak{m}M = \{0_M\}$. The following are equivalent: $M$ has finite length; $M$ is finite-dimensional over the field $R/\mathfrak{m}$; $M$ is a finitely generated $R$-module. In that case $\operatorname{len}_R M = \dim_{R/\mathfrak{m}} M$.
6. (Sequences stop) Let $M$ have finite length, and let a submodule $M_j$ of $M$ be given for each positive integer $j$. If $M_j \subseteq M_{j+1}$ for all $j$, or $M_{j+1} \subseteq M_j$ for all $j$, then there is a positive integer $k$ with $M_j = M_k$ for all $j \ge k$.
:::

## 직관

길이는 가군을 더 쪼갤 수 없는 조각으로 나누었을 때의 조각의 개수입니다. 나누는 방법은 여럿일 수 있으므로 개수가 하나로 정해지는지부터 물어야 합니다. (1)이 그렇다고 답합니다.

열쇠는 진부분가군으로 가면 조성열의 가장 짧은 길이가 반드시 줄어든다는 것입니다. 큰 가군의 조성열을 부분가군과 교집합하면 한 걸음마다 그대로 남거나 사라지는데, 하나도 사라지지 않으면 부분가군이 전체일 수밖에 없습니다. 그러면 어떤 사슬이든 한 걸음마다 이 수가 $1$ 이상 커지므로 가장 짧은 조성열보다 길 수 없습니다.

길이는 벡터공간의 차원처럼 씁니다. (3)은 차원의 덧셈이고, (4)는 "차원이 같은 부분공간은 전체"라는 말입니다. 유한집합의 원소의 개수처럼 쓰는 일도 많습니다. 유한 길이인 가군에서는 커지는 줄도 작아지는 줄도 끝없이 이어질 수 없습니다.

## 증명

:::idea
조성열을 갖는 가군마다 조성열의 가장 짧은 길이를 재고, 진부분가군에서 이 수가 줄어드는 것을 보인다. 그러면 사슬의 길이가 이 수를 넘지 못하고, 조성열의 길이가 모두 이 수와 같아진다.
:::

:::hint
$M_0, \dots, M_n$이 조성열이고 $N$이 부분가군일 때, $N \cap M_i$를 $N \cap M_{i-1}$로 나눈 몫은 어떤 단순 가군의 부분가군과 동형인가요?
:::

:::hint
(3)의 한쪽은 $\{0_M\} \subseteq N \subseteq M$을 조성열로 세분하면 됩니다.
:::

:::proof
**1.** 유한 길이인 가군 $M$에 대하여 $M$의 조성열의 길이 가운데 가장 작은 것을 $\ell(M)$이라 하자. $\ell(\{0_M\}) = 0$이다.

(가) $M$이 유한 길이이고 $N$이 $N \ne M$인 $M$의 부분가군이면, $N$은 유한 길이이고 $\ell(N) < \ell(M)$이다. $n = \ell(M)$이고 $M_0, \dots, M_n$이 조성열이라 하자. $N_i = N \cap M_i$로 두자. $1 \le i \le n$이면 $N_{i-1} = N_i \cap M_{i-1}$이므로 [[second-and-third-isomorphism-theorems-for-modules|가군의 제2·제3 동형 정리]]의 (2)에 의해
$$
N_i/N_{i-1} \cong (N_i + M_{i-1})/M_{i-1}
$$
이고, 오른쪽은 단순 가군 $M_i/M_{i-1}$의 부분가군이다. 따라서 이 몫은 영가군이거나 $M_i/M_{i-1}$ 전체이다. 앞의 경우에는 $N_i = N_{i-1}$이고, 뒤의 경우에는 $N_i/N_{i-1}$이 단순 가군이며 $N_i + M_{i-1} = M_i$이다. 그러므로 열 $N_0, \dots, N_n$에서 되풀이되는 항을 하나씩만 남기면 $N$의 조성열이고, 그 길이는 $N_{i-1} \ne N_i$인 $i$의 개수이다.

이 개수가 $n$이라고 하자. 그러면 모든 $i \ge 1$에서 $N_i + M_{i-1} = M_i$이다. $N_0 = M_0$이고, $N_{i-1} = M_{i-1}$이면 $M_i = N_i + N_{i-1} = N_i$이므로, 귀납법으로 $N_n = M_n$, 곧 $N = M$이 되어 가정에 어긋난다. 따라서 개수는 $n$보다 작고 $\ell(N) < n$이다.

(나) $M$이 유한 길이이고 $L_0, \dots, L_m$이 $M$의 부분가군의 사슬이라 하자. (가)를 $M = L_m$과 $L_{m-1}$에, 다시 $L_{m-1}$과 $L_{m-2}$에 차례로 쓰면 모든 $L_i$는 유한 길이이고
$$
\begin{aligned}
0 = \ell(L_0) &< \ell(L_1) < \cdots \\
&< \ell(L_m) = \ell(M)
\end{aligned}
$$
이다. 이것들은 정수이므로 $m \le \ell(M)$이다. 특히 $M$의 조성열의 길이는 모두 $\ell(M)$ 이하이고, $\ell(M)$의 정의에 의해 $\ell(M)$ 이상이다. 따라서 조성열의 길이는 모두 $\ell(M)$이고, $n = \ell(M)$이다.

$\operatorname{len}_R M = 0$이면 $M = M_0 = \{0_M\}$이다. $\operatorname{len}_R M = 1$이면 $\{0_M\}, M$이 조성열이므로 $M \cong M/\{0_M\}$은 단순 가군이다. 거꾸로 $M$이 단순 가군이면 $\{0_M\}, M$이 조성열이다.

**2.** 주어진 사슬의 세분의 길이는 (1)에 의해 $\operatorname{len}_R M$ 이하이므로, 길이가 가장 큰 세분이 있다. 그것의 세분은 처음 사슬의 세분이기도 하므로 길이가 더 클 수 없다. 사슬의 항은 서로 다르므로 항을 더하지 않은 세분, 곧 자기 자신뿐이다. 단순 가군과 가군의 조성열의 (2)에 의해 그것은 조성열이다. 길이가 $\operatorname{len}_R M$인 사슬은 길이가 더 큰 세분을 갖지 않으므로 같은 까닭으로 조성열이다.

**3.** $N$과 $M/N$이 유한 길이이면 단순 가군과 가군의 조성열의 (3)의 (i)과 (iii)에 의해 두 조성열을 이어 붙인 것이 $M$의 조성열이고, 그 길이는 두 길이의 합이다.

거꾸로 $M$이 유한 길이라 하자. $\{0_M\}$, $N$, $M$ 가운데 같은 것을 하나로 줄인 열은 $M$의 사슬이다. (2)에 의해 이것의 세분인 조성열 $M_0, \dots, M_n$이 있고, $N = M_k$인 $k$가 있다. 같은 항목의 (3)의 (ii)와 (iii)에 의해 $N$과 $M/N$은 조성열을 갖는다.

**4.** (3)에 의해 $\operatorname{len}_R M - \operatorname{len}_R N = \operatorname{len}_R(M/N) \ge 0$이고, 이것이 $0$인 것은 (1)에 의해 $M/N$이 영가군인 것, 곧 $N = M$인 것이다.

**5.** (i) 동형사상 $M \to M'$은 부분가군의 사슬을 같은 길이의 사슬로 보내고, 포함관계를 지키는 부분가군의 짝짓기를 준다. 단순 가군과 가군의 조성열의 (2)의 (나)는 부분가군의 포함관계만으로 적혀 있으므로 조성열은 조성열로 간다.

(ii) [[restriction-of-scalars|스칼라의 제한]]의 (4)의 (iii)에 의해 $M$의 $R$-부분가군과 $R/I$-부분가군은 같다. 다시 (2)의 (나)에 의해 두 쪽의 조성열이 같다.

(iii) 자기준동형의 모닉 관계식의 (1)의 (iv)에 의해 $\mathfrak{m} \subseteq \operatorname{Ann}_R(M)$이고, $R/\mathfrak{m}$은 [[field|체]]이다. (ii)와 단순 가군과 가군의 조성열의 (4)에 의해 앞의 두 조건이 같고 길이는 차원이다. 스칼라의 제한의 (4)의 (iii)에 의해 $M$이 $R$-가군으로 유한생성인 것은 $R/\mathfrak{m}$-가군으로 유한생성인 것과 같고, 생성한 부분가군과 유한생성 가군의 (5)의 (ii)에 의해 이것은 [[dimension-over-a-field|유한차원]]인 것이다.

**6.** (3)에 의해 모든 $M_j$는 유한 길이이고 길이는 $0$ 이상 $\operatorname{len}_R M$ 이하이다. 커지는 열이면 길이가 가장 큰 $M_k$를, 작아지는 열이면 길이가 가장 작은 $M_k$를 잡자. $j \ge k$이면 $M_j$와 $M_k$ 가운데 하나가 다른 하나를 포함하고, (4)와 $k$를 고른 방법에 의해 두 길이가 같다. 다시 (4)에 의해 $M_j = M_k$이다.
:::

## 예시와 반례

:::example[ℤ_n 의 길이]
$n \ge 1$이고 $n = p_1 \cdots p_r$이 소수의 곱이라 합시다(같은 소수가 되풀이되어도 되고, $n = 1$이면 $r = 0$입니다). $\mathbb{Z}$-가군 $\mathbb{Z}_n$의 길이는 $r$입니다. $p_1\mathbb{Z}_n$은 $\mathbb{Z}_{n/p_1}$과 동형이고 몫은 원소가 $p_1$개인 단순 가군이므로, (3)을 되풀이하면 됩니다. $\operatorname{len}_{\mathbb{Z}} \mathbb{Z}_{12} = 3$이고 $\operatorname{len}_{\mathbb{Z}} \mathbb{Z}_{13} = 1$입니다. 원소의 개수가 많다고 길이가 긴 것은 아닙니다.
:::

:::example[k[X, Y]/(X², XY, Y²)]
$k$가 체이고 $R = k[X, Y]$, $\mathfrak{m} = (X, Y)$라 하면 $M = R/\mathfrak{m}^2$에는 부분가군 $\mathfrak{m}/\mathfrak{m}^2$이 있습니다. $\mathfrak{m}$은 $\mathfrak{m}/\mathfrak{m}^2$과 $R/\mathfrak{m}$을 모두 소멸시킵니다. 앞의 것은 $X$, $Y$의 잉여류를 기저로 하는 $2$차원, 뒤의 것은 $1$차원이므로 (5)의 (iii)과 (3)에 의해 $\operatorname{len}_R M = 2 + 1 = 3$입니다.
:::

:::counterexample[스칼라를 줄이면 길이가 달라질 수 있다]
$\mathbb{C}$를 $\mathbb{C}$-가군으로 보면 길이가 $1$이고, $\mathbb{R}$-가군으로 보면 $2$입니다. (5)의 (ii)는 $R$에서 $R/I$로 가는 전사 준동형을 따라 볼 때의 이야기입니다. 포함 함수 $\mathbb{R} \to \mathbb{C}$는 전사가 아니어서 부분가군이 늘어납니다. $\mathbb{C}$를 $\mathbb{Q}$-가군으로 보면 유한 길이도 아닙니다.
:::

:::counterexample[유한 길이가 아니면 전체와 동형인 진부분가군이 있을 수 있다]
$\mathbb{Z}$-가군 $\mathbb{Z}$에서 $2\mathbb{Z}$는 $\mathbb{Z}$와 동형이지만 같지 않습니다. 유한 길이인 가군에서는 (5)의 (i)과 (4)에 의해 이런 일이 없습니다. 줄이 멈춘다는 (6)도 $2^j\mathbb{Z}$($j \ge 1$)에서 성립하지 않습니다.
:::

## 확인 질문

:::check[M 이 유한 길이이고 φ : M → M 이 단사인 자기준동형이면 φ 는 전사인가?]
그렇습니다. $\varphi(M) \cong M$이므로 두 길이가 같고, (4)에 의해 $\varphi(M) = M$입니다. 전사이면 단사라는 것도 (3)에서 나옵니다. $M/\operatorname{Ker} \varphi \cong M$이므로 $\operatorname{Ker} \varphi$의 길이가 $0$이기 때문입니다.
:::

:::check[(1)의 증명에서 가장 짧은 조성열을 고른 까닭은 무엇인가?]
조성열의 길이가 하나로 정해진다는 것을 아직 모르기 때문입니다. 가장 짧은 길이는 뜻이 분명한 수이고, 이 수가 진부분가군에서 줄어드는 것만으로 모든 사슬의 길이가 눌립니다. 조성열도 사슬이므로 그 길이가 모두 가장 짧은 길이와 같아집니다.
:::
