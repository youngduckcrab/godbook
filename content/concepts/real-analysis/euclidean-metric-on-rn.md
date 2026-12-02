---
title: ℝⁿ 의 유클리드 거리
title_en: Euclidean Metric on ℝⁿ
aliases: [유클리드 거리, ℝⁿ 의 거리, 표준 거리, euclidean metric, euclidean distance, standard metric on ℝⁿ]
kind: theorem
field: real-analysis
msc: ["54E35", "26B99"]
level: undergrad
summary: ℝⁿ 의 두 점 사이의 거리를 표준내적이 정하는 노름으로 d(x, y) = ‖x − y‖ 로 두면 ℝⁿ 은 거리공간이 된다. 이 거리는 평행이동으로 변하지 않고 스칼라배에는 절댓값만큼 커지며, 두 점의 거리는 각 성분의 차의 절댓값 이상이고 성분의 차의 절댓값을 모두 더한 것 이하이다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, power-of-a-real-number, mathematical-induction, real-function-space, vector-space, vector-space-basic-properties, finite-sum-of-vectors, standard-basis, inner-product-space, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, triangle-inequality-for-norm, metric-space, open-ball]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.2절 8.2.1소절 Norms, Definition 8.2.1 과 그 뒤의 두 문단, Theorem 8.2.2 와 그 뒤의 삼각부등식 문단 (pp.20–21); 8.2.4소절 연습문제 8.2.1, 8.2.3, 8.2.4 (p.31), 연습문제 8.2.13 (p.33)"
    checked: original
    note: "출처는 Definition 8.2.1(p.20)에서 일반 벡터공간 위의 노름을 정의하고, 노름이 d(x, y) = ‖x − y‖ 로 거리를 정한다는 것을 연습문제 8.2.1(p.31)로 둔다. ℝⁿ 의 유클리드 노름은 점곱 x · y 의 제곱근으로 정의하고, 노름의 조건 (i)(ii)는 'easy to see' 라고만 적으며, 삼각부등식은 Theorem 8.2.2(코시–슈바르츠, p.20)로 보인 뒤(p.21) 'The distance d(x, y) := ‖x − y‖ is the standard distance (standard metric) on ℝⁿ' 이라고 적는다. 이 항목은 출처의 일반 노름을 두지 않고, 선형대수 3 의 표준내적과 그 노름에서 바로 거리를 정한다. (1)의 증명은 이 사이트의 노름과 삼각부등식 항목으로 썼다. (3)의 두 부등식은 출처 연습문제 8.2.3(최대 노름 ‖x‖_∞), 8.2.4(1-노름 ‖x‖₁, 택시 거리)가 정하는 두 노름을 이 항목의 거리와 견준 꼴이다. 출처 연습문제 8.2.13 b)(p.33)는 유한차원 벡터공간의 두 노름이 서로의 양의 상수배로 눌린다는 것을 보이게 하고, (3)의 (i)과 (ii)는 유클리드 노름과 이 두 노름에 대해 그 상수를 1 로 적은 경우이다. 출처 연습문제 8.2.3, 8.2.4 는 그 노름의 단위공을 묻는다. 확인 질문 '$\\mathbb{R}^3$의 두 점 $(\\tfrac{1}{2}, \\tfrac{1}{2}, \\tfrac{1}{2})$와 $(\\tfrac{3}{5}, \\tfrac{3}{5}, \\tfrac{3}{5})$는 각각 열린 공 $B(0_{\\mathbb{R}^3}, 1)$에 드는가?'는 그 단위공과 유클리드 거리의 단위공을 견주는 것과 같은 대상을 다룬다."
  - ref: lebl-basic-analysis
    loc: "7.1절 Metric spaces, Lemma 7.1.4 (p.257), Example 7.1.5 (p.258); 7.2.4소절 연습문제 7.2.18 (p.273); 7.3.4소절 연습문제 7.3.14 (p.278)"
    checked: original
    note: "출처 Example 7.1.5(p.258)는 d(x, y) = √((x₁ − y₁)² + ⋯ + (xₙ − yₙ)²) 을 ℝⁿ 의 표준 거리로 정하고, 거리의 삼각부등식을 Lemma 7.1.4(코시–슈바르츠, p.257)로 제곱한 식에서 보인다. 출처는 ℝⁿ 을 ℝ × ℝ × ⋯ × ℝ 로 쓰고(p.257) 'For n = 1, the real line, this metric agrees with what we defined above' 라고 ℝ¹ 과 ℝ 을 같은 것으로 본다. 이 사이트의 ℝⁿ 은 {1, …, n} 에서 ℝ 로의 함수의 집합이므로 (4)는 ℝ¹ 위에서의 식만 적는다. (3)은 출처 연습문제 7.3.14(p.278: ℝⁿ 위의 d, 합 거리 d′, 최대 거리 d″ 로 수렴하는 수열이 같다)와 연습문제 7.2.18(p.273: 직사각형 R(x, δ) 가 공과 같은 열린집합을 만든다)이 바탕으로 하는 부등식이다. 반례 '성분의 차가 모두 1 인 ℝ² 의 두 점'은 출처 연습문제 7.3.14 의 d 와 d″ 가 다른 수를 주는 경우이다. 확인 질문 '$\\mathbb{R}^3$의 두 점 $(\\tfrac{1}{2}, \\tfrac{1}{2}, \\tfrac{1}{2})$와 $(\\tfrac{3}{5}, \\tfrac{3}{5}, \\tfrac{3}{5})$는 각각 열린 공 $B(0_{\\mathbb{R}^3}, 1)$에 드는가?'는 연습문제 7.2.18 의 직사각형 R(x, δ) 와 공을 견주는 것과 같은 대상을 다룬다."
  - ref: trench-real-analysis
    loc: "5.1 Structure of ℝⁿ, 소절 Length, Distance, and Inner Product, Definition 5.1.3, Example 5.1.2, Lemma 5.1.5, Theorem 5.1.6, Corollary 5.1.7, trench_real_analysis.tex:20156–20325; 연습문제 5.1.4, tex:21215–21226"
    checked: original
    note: "출처 Definition 5.1.3(tex:20156)은 ℝⁿ 의 벡터의 길이 |X| 와 두 점의 거리 |X − Y| 를 정하고, Corollary 5.1.7(tex:20310)이 세 점의 삼각부등식이다. 출처는 노름을 |X| 로 쓰지만 이 사이트는 ‖x‖ 로 쓴다. 예시 'ℝ³ 의 두 점의 거리'는 출처 Example 5.1.2(tex:20174, ℝ⁴ 의 두 벡터의 길이와 거리)와 연습문제 5.1.4(tex:21215, 두 점의 거리를 구하라)와 같은 계산이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(성분 비교 부등식의 경계, 동일시 대신 거리 보존 전단사). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]]의 것이고, $x \in \mathbb{R}^n$의 $k$에서의 값을 $x_k = x(k)$로 쓴다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]을 주고, $\lVert \cdot \rVert$는 그 내적이 정하는 [[norm-in-inner-product-space|노름]]이다. 거리공간은 [[metric-space]]의 것이고, $|\cdot|$은 [[absolute-value|절댓값]]이다. 실수의 열과 그 합 $a_1 + \cdots + a_n$은 [[finite-sum-of-vectors|벡터의 유한 합]]을 $\mathbb{R}$에 쓴 것이다.

**유클리드 거리.** $x, y \in \mathbb{R}^n$에 대하여 $d(x, y) = \lVert x - y \rVert$로 정한 함수 $d : \mathbb{R}^n \times \mathbb{R}^n \to \mathbb{R}$를 $\mathbb{R}^n$의 **유클리드 거리**(euclidean metric)라 한다. [[norm-in-inner-product-space|노름]]의 (8)에 의해

$$
\begin{aligned}
&d(x, y) \\
&\quad = \sqrt{(x_1 - y_1)^2 + \cdots + (x_n - y_n)^2}
\end{aligned}
$$

이다(근호 안은 $k$번째 항이 $(x_k - y_k)^2$인 길이 $n$인 실수의 열의 합). 이 강의에서 $\mathbb{R}^n$을 거리공간이나 위상공간이라 하면, 다른 말이 없는 한 이 거리와 그 거리위상을 준 것이다. 곱집합 $\mathbb{R} \times \mathbb{R}$ 위의 유클리드 거리 $d_E$는 다른 집합 위의 거리이다.

다음이 성립한다. 아래에서 $x$, $y$, $z$는 $\mathbb{R}^n$의 원소이고, $\alpha$, $c$는 실수이며, $0_{\mathbb{R}^n} = (0, \dots, 0)$은 영벡터이다.

1. (거리공간) $(\mathbb{R}^n, d)$는 거리공간이다.
2. (평행이동과 스칼라배) $d(x + z, y + z) = d(x, y)$이고 $d(\alpha x, \alpha y) = |\alpha|\, d(x, y)$이며 $d(x, 0_{\mathbb{R}^n}) = \lVert x \rVert$이다.
3. (성분과의 비교)
   - (i) 모든 $k \in \{1, \dots, n\}$에서 $|x_k - y_k| \le d(x, y)$이다.
   - (ii) $d(x, y) \le |x_1 - y_1| + \cdots + |x_n - y_n|$이다. 오른쪽은 $k$번째 항이 $|x_k - y_k|$인 길이 $n$인 실수의 열의 합이다.
   - (iii) 모든 $k \in \{1, \dots, n\}$에서 $|x_k - y_k| \le c$이면 $d(x, y) \le nc$이다. 모든 $k \in \{1, \dots, n\}$에서 $|x_k - y_k| < c$이면 $d(x, y) < nc$이다.
4. ($n = 1$) $n = 1$이면 $\mathbb{R}^1$의 모든 원소 $x$, $y$에서 $d(x, y) = |x_1 - y_1|$이다.
:::

:::english
Let $n$ be a natural number. $\mathbb{R}^n$ is as in the entry on spaces of real-valued functions, and the value of $x \in \mathbb{R}^n$ at $k$ is written $x_k = x(k)$. $\mathbb{R}^n$ carries the standard inner product, and $\lVert \cdot \rVert$ is the norm determined by that inner product. Metric spaces are as in the entry on metric spaces, and $|\cdot|$ is the absolute value. Sequences of reals and their sums $a_1 + \cdots + a_n$ are the finite sums of vectors applied to $\mathbb{R}$.

**Euclidean metric.** The function $d : \mathbb{R}^n \times \mathbb{R}^n \to \mathbb{R}$ given by $d(x, y) = \lVert x - y \rVert$ for $x, y \in \mathbb{R}^n$ is called the **euclidean metric** on $\mathbb{R}^n$. By (8) of the entry on the norm,

$$
\begin{aligned}
&d(x, y) \\
&\quad = \sqrt{(x_1 - y_1)^2 + \cdots + (x_n - y_n)^2}
\end{aligned}
$$

(the radicand is the sum of the sequence of reals of length $n$ whose $k$th term is $(x_k - y_k)^2$). In this course, when $\mathbb{R}^n$ is called a metric space or a topological space, it carries this metric and its metric topology unless stated otherwise. The euclidean metric $d_E$ on the product set $\mathbb{R} \times \mathbb{R}$ is a metric on a different set.

The following hold. Below, $x$, $y$, $z$ are elements of $\mathbb{R}^n$, $\alpha$ and $c$ are real numbers, and $0_{\mathbb{R}^n} = (0, \dots, 0)$ is the zero vector.

1. (Metric space) $(\mathbb{R}^n, d)$ is a metric space.
2. (Translations and scalar multiples) $d(x + z, y + z) = d(x, y)$, $d(\alpha x, \alpha y) = |\alpha|\, d(x, y)$, and $d(x, 0_{\mathbb{R}^n}) = \lVert x \rVert$.
3. (Comparison with components)
   - (i) $|x_k - y_k| \le d(x, y)$ for every $k \in \{1, \dots, n\}$.
   - (ii) $d(x, y) \le |x_1 - y_1| + \cdots + |x_n - y_n|$. The right side is the sum of the sequence of reals of length $n$ whose $k$th term is $|x_k - y_k|$.
   - (iii) If $|x_k - y_k| \le c$ for every $k \in \{1, \dots, n\}$, then $d(x, y) \le nc$. If $|x_k - y_k| < c$ for every $k \in \{1, \dots, n\}$, then $d(x, y) < nc$.
4. ($n = 1$) If $n = 1$, then $d(x, y) = |x_1 - y_1|$ for all elements $x$, $y$ of $\mathbb{R}^1$.
:::

## 직관

평면 지도에서 두 지점 사이의 거리를 잴 때 우리는 직선으로 잰 길이를 씁니다. 그 길이는 동서로 떨어진 정도보다 짧을 수 없고(어느 한 방향의 차이 이상), 동서로 간 뒤 남북으로 가는 길의 길이보다 길 수도 없습니다(각 방향의 차이를 모두 더한 것 이하). (3)의 (i)과 (ii)가 이 두 비교입니다. 지도의 "방향"이 $\mathbb{R}^n$의 성분 $k$이고, "그 방향의 차이"가 $|x_k - y_k|$입니다.

선형대수 3 에서 이미 노름 $\lVert x \rVert$와 그 삼각부등식을 증명했으므로, 거리를 $d(x, y) = \lVert x - y \rVert$로 두면 거리공간의 네 조건은 노름의 성질을 옮겨 적는 것으로 끝납니다. 이 항목의 새 내용은 거리와 성분을 견주는 (3)입니다. 이 비교 덕분에 "모든 성분이 가까우면 두 점이 가깝다"와 "두 점이 가까우면 모든 성분이 가깝다"를 오갈 수 있고, 다음 항목들이 수렴과 연속을 성분으로 따질 때 이 부등식을 씁니다. (3)의 (iii)에서 $n$이 곱해지는 까닭은 성분 $n$개의 차를 모두 더하기 때문이고, 아래 반례처럼 $n \ge 2$이면 $c$만으로는 거리를 누를 수 없을 수 있습니다.

$\mathbb{R}^1$과 $\mathbb{R}$, $\mathbb{R}^2$와 $\mathbb{R} \times \mathbb{R}$는 이 사이트에서 서로 다른 집합입니다. 그래서 (4)는 $\mathbb{R}^1$ 위의 식만 적고, 앞 강의들의 거리공간 $\mathbb{R}$, $(\mathbb{R} \times \mathbb{R}, d_E)$와의 관계는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]에서 거리를 보존하는 전단사로 진술합니다.

## 증명

:::idea
거리의 네 조건은 노름의 성질이다. 성분 하나와의 비교는 표준기저 $e_k$와의 코시–슈바르츠 부등식이고, 합과의 비교는 $x - y$를 표준기저로 펼친 뒤 노름의 삼각부등식을 쓰는 것이다.
:::

:::hint
$x_k - y_k = \langle x - y, e_k \rangle$이고 $\lVert e_k \rVert = 1$입니다.
:::

:::hint
$x - y = (x_1 - y_1)e_1 + \cdots + (x_n - y_n)e_n$입니다. (iii)은 모든 항이 $c$인 열의 합이 $nc$라는 것을 길이에 대한 귀납으로 보이면 됩니다.
:::

:::proof
"노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]]의 번호, "삼각 (n)"은 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "절댓값 (n)"은 [[absolute-value|절댓값]]의 번호이다. 실수의 계산 (K1)–(K12)는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다.

**준비: 성분으로 계산하기.** [[real-function-space|실숫값 함수의 공간]]의 진술의 세 줄에 의해 $\mathbb{R}^n$에서 덧셈, 스칼라배, 덧셈 역원은 성분마다 하고 두 원소가 같은 것은 정확히 모든 성분이 같을 때이다. [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B2)에 의해 $u - v = u + (-v)$이므로 모든 $k$에서 $(u - v)_k = u_k + (-v_k) = u_k - v_k$이다.

**(1).** $x$, $y$, $z \in \mathbb{R}^n$이라 하자. (i) 노름 (1)에 의해 $0 \le \lVert x - y \rVert = d(x, y)$이다. (ii) 노름 (1)에 의해 $d(x, y) = 0$인 것은 정확히 $x - y = 0_{\mathbb{R}^n}$일 때이고, (B12)에 의해 이것은 정확히 $x = y$일 때이다. (iii) 노름 (3)에 의해 $\lVert x - y \rVert = \lVert y - x \rVert$, 곧 $d(x, y) = d(y, x)$이다. (iv) 삼각 (3)에 의해 $\lVert x - z \rVert \le \lVert x - y \rVert + \lVert y - z \rVert$, 곧 $d(x, z) \le d(x, y) + d(y, z)$이다. 따라서 [[metric-space|거리공간]]의 네 조건이 모두 성립한다.

**(2).** 모든 $k$에서 $((x + z) - (y + z))_k = (x_k + z_k) - (y_k + z_k) = x_k - y_k$이다((K1), (K2), (K4), (K12)의 (iv)와 (K8)의 덧셈 역원). 성분이 모두 같으므로 $(x + z) - (y + z) = x - y$이고, 두 쪽의 노름을 취하면 $d(x + z, y + z) = d(x, y)$이다. 또 (B11)에 의해 $\alpha x - \alpha y = \alpha(x - y)$이므로 노름 (3)에 의해 $d(\alpha x, \alpha y) = \lVert \alpha(x - y) \rVert = |\alpha| \lVert x - y \rVert = |\alpha|\, d(x, y)$이다. 끝으로 모든 $k$에서 $(x - 0_{\mathbb{R}^n})_k = x_k - 0 = x_k$이므로 $x - 0_{\mathbb{R}^n} = x$이고 $d(x, 0_{\mathbb{R}^n}) = \lVert x \rVert$이다.

**(3)의 (i).** $u = x - y$로 두면 위의 준비에 의해 $u_k = x_k - y_k$이다. [[standard-inner-product|표준내적]]의 (2)에 의해 $\langle u, e_k \rangle = u_k$이고, 노름 (8)에 의해 $\lVert e_k \rVert = 1$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
|x_k - y_k| &= |\langle u, e_k \rangle| \\
&\le \lVert u \rVert \lVert e_k \rVert = \lVert u \rVert \\
&= d(x, y)
\end{aligned}
$$
이다((K4)).

**(3)의 (ii).** [[standard-basis|표준기저]]의 (3)에 의해 $u = u_1 e_1 + \cdots + u_n e_n$이다. 삼각 (5)를 $k$번째 항이 $u_k e_k$인 벡터의 열에 쓰면 $\lVert u \rVert \le \lVert u_1 e_1 \rVert + \cdots + \lVert u_n e_n \rVert$이다. 노름 (3)과 (8)에 의해 모든 $k$에서 $\lVert u_k e_k \rVert = |u_k| \lVert e_k \rVert = |u_k|$이므로, 오른쪽의 열은 $k$번째 항이 $|u_k| = |x_k - y_k|$인 열과 같은 열이고([[finite-sum-of-vectors|벡터의 유한 합]]의 진술: 길이가 같은 두 열은 모든 자리에서 항이 같으면 같은 열이다) 두 합은 같다. 따라서 $d(x, y) = \lVert u \rVert \le |x_1 - y_1| + \cdots + |x_n - y_n|$이다.

**(3)의 (iii).** $a_k = |x_k - y_k|$로 두고, $0 \le j \le n$인 정수 $j$에 대하여 $s_j$를 열 $a_1, \dots, a_n$의 처음 $j$개의 합이라 하자. 합의 재귀적 정의에 의해 $s_0 = 0$이고 $0 \le j < n$이면 $s_{j+1} = s_j + a_{j+1}$이다(처음 $j + 1$개로 이루어진 열의 처음 $j$개는 처음 $j$개이다). 또 $s_n = a_1 + \cdots + a_n$이다.

모든 $k$에서 $a_k \le c$라 하자. $0 \le j \le n$인 모든 정수 $j$에서 $s_j \le jc$임을 $j$에 대한 [[mathematical-induction|수학적 귀납법]](시작점 $0$)으로 보인다. $j = 0$이면 $s_0 = 0 = 0c$이다((K9)). $j < n$에서 $s_j \le jc$이면 $a_{j+1} \le c$와 순서 (2)의 (iii)에 의해 $s_{j+1} = s_j + a_{j+1} \le jc + c = (j + 1)c$이다((K3), (K4)). 따라서 $s_n \le nc$이고, (ii)와 순서 (1)의 (v)에 의해 $d(x, y) \le s_n \le nc$이다.

모든 $k$에서 $a_k < c$라 하자. $1 \le j \le n$인 모든 정수 $j$에서 $s_j < jc$임을 시작점 $1$인 귀납법으로 보인다. $j = 1$이면 $s_1 = s_0 + a_1 = a_1 < c = 1c$이다((K4)와 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H0)). $1 \le j < n$에서 $s_j < jc$이면 $a_{j+1} < c$와 순서 (2)의 (iv)에 의해 $s_{j+1} = s_j + a_{j+1} < jc + c = (j + 1)c$이다. $n \ge 1$이므로 $s_n < nc$이고, (ii)와 순서 (1)의 (v)에 의해 $d(x, y) < nc$이다.

**(4).** $n = 1$이면 (i)을 $k = 1$에 쓰면 $|x_1 - y_1| \le d(x, y)$이다. 길이 $1$인 열의 합은 그 항이므로((H0)) (ii)는 $d(x, y) \le |x_1 - y_1|$이다. 순서 (1)의 (ii)에 의해 $d(x, y) = |x_1 - y_1|$이다.
:::

## 예시와 반례

:::example[ℝ³ 의 두 점의 거리]
$\mathbb{R}^3$의 $x = (1, 0, 3)$, $y = (-1, 2, 2)$를 봅시다. $x - y = (2, -2, 1)$이므로 $d(x, y) = \sqrt{2^2 + (-2)^2 + 1^2} = \sqrt{9} = 3$입니다($3 \cdot 3 = 9$이고 $0 \le 3$이므로 [[square-root-exists|제곱근의 존재]]의 (1)의 유일성에 의해 $\sqrt{9} = 3$). 성분의 차의 절댓값은 $2$, $2$, $1$이고 모두 $3$ 이하이며((3)의 (i)), 그 합 $5$는 $3$ 이상입니다((3)의 (ii)). 성분의 차가 모두 $2$ 이하이므로 (3)의 (iii)은 $d(x, y) \le 3 \cdot 2 = 6$을 줍니다. 이 어림은 실제 거리 $3$보다 큽니다.
:::

:::example[한 성분만 다른 두 점]
$\mathbb{R}^3$에서 $x = (5, 7, -1)$, $y = (5, 4, -1)$이면 $x - y = (0, 3, 0)$이고 $d(x, y) = \sqrt{0 + 9 + 0} = 3$입니다. 성분의 차의 절댓값은 $0$, $3$, $0$이므로 (3)의 (i)은 $k = 2$에서 등호이고, 합 $0 + 3 + 0 = 3$도 거리와 같아 (3)의 (ii)도 등호입니다.
:::

:::counterexample[성분의 차가 모두 1 인 ℝ² 의 두 점]
$\mathbb{R}^2$에서 $x = (1, 1)$, $y = (0, 0)$이면 두 성분의 차의 절댓값은 모두 $1$이지만 $d(x, y) = \sqrt{1 + 1} = \sqrt{2}$이고, $1 < 2$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $1 = \sqrt{1} < \sqrt{2}$입니다. 그래서 이 두 점에서는 "모든 성분의 차가 $c$ 이하이면 거리도 $c$ 이하"가 $c = 1$로 성립하지 않습니다. (3)의 (iii)이 주는 어림은 $d(x, y) \le 2 \cdot 1 = 2$입니다.
:::

## 확인 질문

:::check[$\mathbb{R}^3$의 두 점 $(\tfrac{1}{2}, \tfrac{1}{2}, \tfrac{1}{2})$와 $(\tfrac{3}{5}, \tfrac{3}{5}, \tfrac{3}{5})$는 각각 열린 공 $B(0_{\mathbb{R}^3}, 1)$에 드는가?]
첫째 점 $v$는 듭니다. (2)에 의해 $d(v, 0_{\mathbb{R}^3}) = \lVert v \rVert$이고 $\lVert v \rVert^2 = \tfrac{1}{4} + \tfrac{1}{4} + \tfrac{1}{4} = \tfrac{3}{4} < 1 = \lVert e_1 \rVert^2$이므로 [[norm-in-inner-product-space|노름]]의 (2)에 의해 $\lVert v \rVert < \lVert e_1 \rVert = 1$입니다. 둘째 점 $w$는 들지 않습니다. $\lVert w \rVert^2 = 3 \cdot \tfrac{9}{25} = \tfrac{27}{25}$이고 $1 < \tfrac{27}{25}$이므로 같은 이유로 $1 < \lVert w \rVert$입니다. 둘째 점은 모든 성분의 절댓값이 $1$보다 작은데도 공 밖에 있습니다.
:::

:::check[$\mathbb{R}^4$의 두 점 $x$, $y$가 모든 $k$에서 $|x_k - y_k| < \tfrac{1}{8}$을 만족하면 $d(x, y)$에 대해 무엇을 말할 수 있는가?]
(3)의 (iii)을 $n = 4$, $c = \tfrac{1}{8}$에 쓰면 $d(x, y) < 4 \cdot \tfrac{1}{8} = \tfrac{1}{2}$입니다.
:::
