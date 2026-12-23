---
title: 경로 적분의 호모토피 불변성
title_en: Homotopy Invariance of Path Integrals
aliases: [코시 정리의 호모토피 꼴, homotopy form of Cauchy's theorem, Cauchy's theorem for homotopic paths]
kind: theorem
field: complex-analysis
msc: ["30", "55"]
level: undergrad
summary: "G 가 복소평면의 열린집합이고 f 가 G 위의 정칙함수이면, 두 끝점을 고정한 채 G 안에서 연속으로 옮길 수 있는 두 경로를 따른 f 의 적분은 같다. 경로열은 이어 매긴 연속 경로로 바꾸어 진술한다. 증명은 국소 원시함수가 만드는 피복 공간에서 들어올림의 끝점이 적분을 읽어 낸다는 것과 호모토피 들어올림을 쓴다. 중간 단계의 경로는 연속이기만 하면 된다."
requires: [complex-number, complex-field, complex-exponential-function, definition-of-pi, complex-plane-as-metric-space, open-set-in-metric-space, power-of-a-complex-number, subspace-topology, continuous-map, complex-derivative, derivative-of-complex-valued-function, path-in-the-complex-plane, path-integral, primitive-and-path-integral, integrals-over-circles, complex-finite-sum, continuous-path, path-homotopy, covering-map, path-lifting, homotopy-lifting, covering-of-local-primitives, punctured-plane-not-simply-connected, cosine-and-sine, periodicity-of-trigonometric-functions]
proof: full
sources:
  - ref: isabelle-hol-complex-analysis
    loc: "보조정리 contour_integral_nearby 앞의 설명글, Cauchy_Integral_Theorem.thy:1142–1148; 보조정리 Cauchy_theorem_homotopic, Cauchy_Integral_Theorem.thy:1448–1607; 명제 Cauchy_theorem_homotopic_paths, Cauchy_Integral_Theorem.thy:1609–1614; 명제 Cauchy_theorem_homotopic_loops, Cauchy_Integral_Theorem.thy:1616–1621; 보조정리 Cauchy_theorem_null_homotopic, Cauchy_Integral_Theorem.thy:1628–1632"
    checked: original
    note: "출처의 명제 Cauchy_theorem_homotopic_paths 는 S 가 열린집합이고 f 가 S 에서 정칙이며 조각마다 매끄러운 두 경로 g, h 가 끝점을 고정한 채 S 에서 호모토픽이면 두 적분이 같다는 것으로, 이 항목의 (3)과 같은 내용이다. 출처는 가까운 두 경로의 적분이 같다는 보조정리를 먼저 증명하고 그것으로 호모토피를 따라 가고, 이 항목은 피복 공간의 들어올림을 쓴다. 명제 Cauchy_theorem_homotopic_loops 는 끝점을 고정하지 않고 중간 단계마다 닫혀 있기만 한 호모토피에 대한 것이고, 이 항목은 그 꼴을 싣지 않는다."
  - ref: lebl-guide-complex-analysis
    loc: "4.5절 Homotopy version of Cauchy, 절 첫머리의 글과 Definition 4.5.1, Example 4.5.2 (p.109), Lemma 4.5.3 앞의 글과 Lemma 4.5.3 (p.110), Corollary 4.5.7, Theorem 4.5.8, Exercise 4.5.2, Exercise 4.5.3 (p.112), Definition 4.5.9, Proposition 4.5.10, Theorem 4.5.12 (p.113); 10.2.3절 Monodromy theorem, Definition 10.2.12, Proposition 10.2.13 과 증명 (p.228)"
    checked: original
    note: "출처 Definition 4.5.1 의 호모토피는 닫힌 경로 사이의 것으로, 중간 단계의 경로가 닫혀 있기만 하면 되고 끝점이 움직여도 된다. 이 항목의 경로 호모토피는 두 끝점을 고정하는 것으로, 출처에서는 Definition 10.2.12(p.228)의 'fixed-endpoint homotopic' 이 이것에 맞는다. 출처 Corollary 4.5.7 은 U 에서 호모토픽인 두 닫힌 경로를 따른 정칙함수의 적분이 같다는 것이고, Theorem 4.5.8 은 상수와 호모토픽인 닫힌 경로에서 적분이 0 이라는 것이다. 출처는 감는 수가 호모토피로 바뀌지 않는다는 것과 앞 절의 호몰로지에 관한 따름정리로 이것을 얻는다. Proposition 10.2.13 은 해석적으로 이어 간 값이 끝점을 고정한 호모토피로 바뀌지 않는다는 것이고, 그 증명은 호모토피의 단계 s 에 대한 끝값이 국소적으로 상수임을 보인다. 확인 질문 '중간 단계의 경로도 C¹ 경로여야 하나요?'의 문제를 출처는 Lemma 4.5.3 앞의 글에서 꺼내고, 연속 경로의 감는 수를 따로 정해서 푼다. Exercise 4.5.2 와 Exercise 4.5.3 은 중간 단계의 경로가 모두 조각마다 C¹ 인 호모토피로 바꿀 수 있음을 보이는 다른 길이다."
  - ref: beck-first-course-complex-analysis
    loc: "Cauchy's Theorem 절의 첫 정의(닫힌 경로의 G-homotopic), source/sec_cauchythm.ptx:10–32; Theorem cauchythm 과 증명, source/sec_cauchythm.ptx:89–104, 149–254; Corollary cauchycor, source/sec_cauchythm.ptx:283–295; 4장 연습문제 C-contractible, source/exercises-chap4.ptx:612–627"
    checked: original
    note: "출처 Theorem cauchythm 은 닫힌 경로의 호모토피(중간 단계가 닫혀 있는 것)에 대한 것이다. 출처는 완전한 증명이 책의 범위를 넘는다고 적고, f′ 이 연속이고 호모토피가 조각마다 연속인 이계 도함수를 갖는다는 가정을 더해 적분 기호 안의 미분으로 증명한다. 이 항목은 그런 가정을 두지 않는다. Corollary cauchycor 는 한 점으로 줄어드는 닫힌 경로에서 적분이 0 이라는 것으로 (4)에 해당한다. 4장 연습문제는 ℂ 의 모든 닫힌 경로가 ℂ-contractible 이고 아무 두 닫힌 경로가 ℂ-homotopic 임을 보이라는 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다. $\mathbb{C}$의 거리와 위상은 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, $\mathbb{C}$의 부분집합에는 부분공간 위상([[subspace-topology]])을 준다. 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. C¹ 경로, 경로열과 그 시작점, 끝점, 상, 닫힌 경로열은 [[path-in-the-complex-plane|경로]], 경로 적분 $\int_\gamma f$와 경로열의 경로 적분 $\int_\Gamma f$는 [[path-integral|경로 적분]]의 것이다. 연속 경로, 상수 연속 경로는 [[continuous-path]], 경로 호모토픽은 [[path-homotopy|경로 호모토피와 경로류]]의 것이다. $y_0$에서 시작하는 들어올림은 [[path-lifting|경로 들어올림]]의 (1), 공간 $Y_f$와 피복 사상 $p_f : Y_f \to G$는 [[covering-of-local-primitives|국소 원시함수가 만드는 피복 공간]]의 것이다.

**이어 매긴 연속 경로.** $\Gamma = (\gamma_1, \dots, \gamma_k)$가 경로열이고 $\gamma_j$가 $[a_j, b_j]$ 위의 C¹ 경로라 하자. 연속 경로 $\eta : [0, 1] \to \mathbb{C}$가 **$\Gamma$를 이어 매긴 연속 경로**인 것은 정확히, $0 = t_0 < t_1 < \dots < t_k = 1$인 실수 $t_0, \dots, t_k$가 있어 $1 \le j \le k$인 모든 정수 $j$와 모든 $s \in [0, 1]$에서
$$
\begin{aligned}
&\eta\bigl((1 - s)\,t_{j-1} + s\,t_j\bigr) \\
&\quad = \gamma_j\bigl(a_j + s(b_j - a_j)\bigr)
\end{aligned}
$$
일 때이다. 곧 $\eta$는 $[t_{j-1}, t_j]$에서 $\gamma_j$를 일정한 비율로 따라간다. $t_j$를 달리 잡으면 다른 $\eta$를 얻는다.

아래에서 $G$는 $\mathbb{C}$의 열린집합이고 $f : G \to \mathbb{C}$는 정칙함수이다.

1. (이어 매긴 연속 경로의 존재와 상) $\Gamma$를 경로열이라 하자.
   - (i) $\Gamma$를 이어 매긴 연속 경로가 있다.
   - (ii) $\eta$가 $\Gamma$를 이어 매긴 연속 경로이면 $\eta$는 $\Gamma$의 시작점에서 $\Gamma$의 끝점으로 가고, $\eta$의 상은 $\Gamma$의 상과 같다.
   - (iii) $\gamma$가 $[0, 1]$ 위의 C¹ 경로이면 $\gamma$ 자신이 경로열 $(\gamma)$를 이어 매긴 연속 경로이다.
2. (들어올림의 끝점) $\Gamma$가 상이 $G$의 부분집합인 경로열이고 $\eta$가 $\Gamma$를 이어 매긴 연속 경로이며 $w_0$이 복소수라 하자. $(\eta(0), w_0)$에서 시작하는 $\eta$의 ($p_f$를 통한) 들어올림의 끝점은 $\bigl(\eta(1),\ w_0 + \int_\Gamma f\bigr)$이다.
3. (**호모토피 불변성**) $\Gamma$와 $\Delta$가 상이 $G$의 부분집합인 경로열이고, $\eta$와 $\theta$가 각각 $\Gamma$와 $\Delta$를 이어 매긴 연속 경로라 하자. $\eta$가 $\theta$와 $G$에서 경로 호모토픽이면
   $$
   \int_\Gamma f = \int_\Delta f
   $$
   이다. 특히 $[0, 1]$ 위의 두 C¹ 경로 $\gamma$, $\delta$의 상이 $G$의 부분집합이고 $\gamma$가 $\delta$와 $G$에서 경로 호모토픽이면 $\int_\gamma f = \int_\delta f$이다.
4. (한 점으로 줄어드는 닫힌 경로열) $\Gamma$가 상이 $G$의 부분집합인 닫힌 경로열이고, $\Gamma$를 이어 매긴 연속 경로 $\eta$가 $\eta(0)$의 상수 연속 경로와 $G$에서 경로 호모토픽이면 $\int_\Gamma f = 0$이다.
:::

:::english
**Joined continuous paths.** Let $\Gamma = (\gamma_1, \dots, \gamma_k)$ be a chain of paths, $\gamma_j$ being a C¹ path on $[a_j, b_j]$. A continuous path $\eta : [0, 1] \to \mathbb{C}$ is a **continuous path joining up $\Gamma$** if there are real numbers $0 = t_0 < t_1 < \dots < t_k = 1$ such that for every integer $j$ with $1 \le j \le k$ and every $s \in [0, 1]$
$$
\begin{aligned}
&\eta\bigl((1 - s)\,t_{j-1} + s\,t_j\bigr) \\
&\quad = \gamma_j\bigl(a_j + s(b_j - a_j)\bigr).
\end{aligned}
$$
That is, $\eta$ follows $\gamma_j$ on $[t_{j-1}, t_j]$ at a constant rate. Another choice of the $t_j$ gives another $\eta$.

Let $G$ be an open subset of $\mathbb{C}$ and $f : G \to \mathbb{C}$ a holomorphic function.

1. (Existence and image) Let $\Gamma$ be a chain of paths.
   - (i) There is a continuous path joining up $\Gamma$.
   - (ii) If $\eta$ joins up $\Gamma$, then $\eta$ goes from the initial point of $\Gamma$ to its end point, and the image of $\eta$ equals the image of $\Gamma$.
   - (iii) If $\gamma$ is a C¹ path on $[0, 1]$, then $\gamma$ itself joins up the chain $(\gamma)$.
2. (End points of lifts) Let $\Gamma$ be a chain of paths whose image is a subset of $G$, let $\eta$ join up $\Gamma$, and let $w_0$ be a complex number. The lift of $\eta$ (through $p_f$) starting at $(\eta(0), w_0)$ has end point $\bigl(\eta(1),\ w_0 + \int_\Gamma f\bigr)$.
3. (**Homotopy invariance**) Let $\Gamma$ and $\Delta$ be chains of paths whose images are subsets of $G$, and let $\eta$ and $\theta$ join up $\Gamma$ and $\Delta$ respectively. If $\eta$ is path homotopic to $\theta$ in $G$, then
   $$
   \int_\Gamma f = \int_\Delta f.
   $$
   In particular, if $\gamma$ and $\delta$ are C¹ paths on $[0, 1]$ whose images are subsets of $G$ and $\gamma$ is path homotopic to $\delta$ in $G$, then $\int_\gamma f = \int_\delta f$.
4. (Closed chains that shrink to a point) If $\Gamma$ is a closed chain of paths whose image is a subset of $G$, and a continuous path $\eta$ joining up $\Gamma$ is path homotopic in $G$ to the constant path at $\eta(0)$, then $\int_\Gamma f = 0$.
:::

## 직관

두 못에 양 끝을 묶은 고무줄을 생각해 보세요. 평면에서 고무줄을 이리저리 밀어 옮겨도, $f$가 정칙인 영역 $G$를 벗어나지 않고 못에서 풀리지 않으면 고무줄을 따라 잰 적분은 변하지 않습니다. 변하려면 $G$에 들지 않는 점, 곧 구멍을 넘어가야 합니다.

왜 그럴까요? 국소 원시함수가 만드는 계단 건물에서 보면, 경로를 따라 걸은 뒤의 높이 변화가 적분입니다. 고무줄을 조금씩 밀면 건물 안의 길도 함께 조금씩 움직입니다. 그 끝점은 늘 같은 못의 바로 위에 있어야 하는데, 못 위의 자리들은 서로 떨어져 있습니다. 연속으로 움직이는 점이 떨어진 자리 사이를 건너뛸 수는 없으므로 끝점은 제자리에 있고, 높이 변화는 그대로입니다.

여기서 고무줄의 중간 모양은 연속이기만 하면 됩니다. 매끄럽지 않은 중간 경로를 따라서는 경로 적분이 정의되지 않지만, 들어올림은 연속 경로이기만 하면 있습니다. 그래서 이 증명은 중간 단계에서 적분을 말하지 않습니다.

## 증명

:::idea
(2)가 핵심입니다. C¹ 경로 하나를 따라 들어올리면 높이가 그 경로의 적분만큼 변한다는 것은 이미 압니다. 경로열은 조각마다 이것을 되풀이하면 됩니다. 그 다음은 호모토픽인 두 연속 경로를 같은 점에서 들어올리면 끝점이 같다는 정리를 읽기만 하면 됩니다. 끝점이 같으면 둘째 성분이 같고, 그것이 두 적분입니다.
:::

:::hint
(1)의 (i)은 $k$에 대한 귀납법으로 하세요. 마지막 경로 하나를 뗀 경로열을 이어 매긴 연속 경로에 마지막 경로를 이으면 됩니다. $t_j$는 어떻게 바뀌나요?
:::

:::hint
(2)에서 들어올림을 $[t_{j-1}, t_j]$로 제한하고 $[0, 1]$로 다시 매긴 것은 무엇의 들어올림인가요?
:::

:::proof
$j$번째 경로 $\gamma_j : [a_j, b_j] \to \mathbb{C}$에 대하여 $s \in [0, 1]$에서의 값이 $\gamma_j(a_j + s(b_j - a_j))$인 함수를 $\hat\gamma_j : [0, 1] \to \mathbb{C}$라 하자. [[path-integral|경로 적분]]의 (5)를 $m = b_j - a_j$, $k = a_j$와 구간 $[0, 1]$에 쓰면, $\hat\gamma_j$는 상이 $\gamma_j$의 상과 같은 C¹ 경로이고, 그 상 위에서 연속인 모든 함수 $g$에서 $\int_{\hat\gamma_j} g = \int_{\gamma_j} g$이다. $\hat\gamma_j$는 $\gamma_j(a_j)$에서 $\gamma_j(b_j)$로 가는 연속 경로이다. 이 기호로 정의의 등식은 $\eta((1 - s)t_{j-1} + s t_j) = \hat\gamma_j(s)$이다.

**(1)의 증명.** (iii) $k = 1$, $t_0 = 0$, $t_1 = 1$로 두면 $(1 - s)t_0 + s t_1 = s$이고 $[a_1, b_1] = [0, 1]$이므로 정의의 등식은 $\gamma(s) = \gamma(s)$이다.

(i) $k$에 대한 귀납법으로 보인다. $k = 1$이면 $\eta = \hat\gamma_1$, $t_0 = 0$, $t_1 = 1$로 둔다. $k \ge 2$이고 경로가 $k - 1$개인 경로열에서 성립한다고 하자. $(\gamma_1, \dots, \gamma_{k-1})$은 경로열이므로, $0 = t'_0 < \dots < t'_{k-1} = 1$과 함께 이것을 이어 매긴 연속 경로 $\eta'$이 있다. $\eta'(1) = \hat\gamma_{k-1}(1) = \gamma_{k-1}(b_{k-1})$은 $\gamma_k$의 시작점 $\hat\gamma_k(0)$과 같으므로, 이은 연속 경로 $\eta = \eta' \ast \hat\gamma_k$가 [[continuous-path]]의 (3)에 의해 정해진다. $j \le k - 1$이면 $t_j = t'_j / 2$로, $t_k = 1$로 둔다. $0 = t_0 < \dots < t_{k-1} = \tfrac{1}{2} < t_k = 1$이다.

- $1 \le j \le k - 1$이면 $u = (1 - s)t_{j-1} + s t_j$는 $\tfrac{1}{2}$ 이하이고 $2u = (1 - s)t'_{j-1} + s t'_j$이므로 $\eta(u) = \eta'(2u) = \hat\gamma_j(s)$이다.
- $j = k$이면 $u = (1 - s)\tfrac{1}{2} + s = \tfrac{1}{2} + \tfrac{s}{2}$이고 $\eta(u) = \hat\gamma_k(2u - 1) = \hat\gamma_k(s)$이다.

따라서 $\eta$는 $\Gamma$를 이어 매긴 연속 경로이다.

(ii) $\eta(0) = \hat\gamma_1(0)$은 $\Gamma$의 시작점이고 $\eta(1) = \hat\gamma_k(1)$은 $\Gamma$의 끝점이다. $[0, 1]$의 모든 점은 어떤 $j$에서 $[t_{j-1}, t_j]$에 들고, $[t_{j-1}, t_j]$의 점은 정확히 $s \in [0, 1]$에 대한 $(1 - s)t_{j-1} + s t_j$이다. 따라서 $\eta$의 상은 $\hat\gamma_j$의 상의 합집합, 곧 $\Gamma$의 상이다.

**(2)의 증명.** (1)의 (ii)와 [[continuous-path]]의 (5)에 의해 $\eta$는 $G$의 연속 경로이다. [[covering-of-local-primitives|국소 원시함수가 만드는 피복 공간]]의 (2)에 의해 $p_f$는 피복 사상이고 $p_f(\eta(0), w_0) = \eta(0)$이므로, [[path-lifting|경로 들어올림]]의 (1)에 의해 $(\eta(0), w_0)$에서 시작하는 $\eta$의 들어올림 $\lambda$가 있다. $0 \le j \le k$인 정수 $j$에 대하여 $I_j$를 $j \ge 1$이면 $\sum_{i=1}^{j} \int_{\gamma_i} f$, $j = 0$이면 $0$이라 하고,
$$
\lambda(t_j) = (\eta(t_j),\ w_0 + I_j)
$$
임을 $j$에 대한 귀납법으로 보이자. $j = 0$이면 $\lambda$의 시작점이다.

$1 \le j \le k$이고 $j - 1$에서 성립한다고 하자. $s \in [0, 1]$에서의 값이 $\lambda((1 - s)t_{j-1} + s t_j)$인 함수를 $\lambda_j$라 하면, [[continuous-path]]의 (8)에 의해 $\lambda_j$는 $Y_f$의 연속 경로이고, $p_f(\lambda_j(s)) = \eta((1 - s)t_{j-1} + s t_j) = \hat\gamma_j(s)$이다. 따라서 $\lambda_j$는 $\lambda(t_{j-1})$에서 시작하는 $\hat\gamma_j$의 들어올림이다. 귀납 가정에 의해 그 시작점은 $(\hat\gamma_j(0), w_0 + I_{j-1})$이다. $\hat\gamma_j$는 상이 $G$의 부분집합인 $[0, 1]$ 위의 C¹ 경로이므로, [[covering-of-local-primitives|국소 원시함수가 만드는 피복 공간]]의 (4)에 의해 이 점에서 시작하는 $\hat\gamma_j$의 들어올림의 끝점은
$$
\Bigl(\hat\gamma_j(1),\ w_0 + I_{j-1} + \int_{\hat\gamma_j} f\Bigr)
$$
이다. $\hat\gamma_j(1) = \eta(t_j)$이고 $I_{j-1} + \int_{\hat\gamma_j} f = I_j$이므로 $\lambda(t_j) = \lambda_j(1) = (\eta(t_j), w_0 + I_j)$이다.

$j = k$로 두면 $t_k = 1$이고 $I_k = \int_\Gamma f$이다.

**(3)의 증명.** $\eta$와 $\theta$가 경로 호모토픽이므로 $\eta(0) = \theta(0)$이다. $y_0 = (\eta(0), 0)$에서 시작하는 $\eta$와 $\theta$의 들어올림의 끝점은 (2)에 의해 각각 $(\eta(1), \int_\Gamma f)$와 $(\theta(1), \int_\Delta f)$이다. [[homotopy-lifting|호모토피 들어올림]]의 (3)의 (iii)에 의해 두 끝점은 같다. 둘째 성분을 비교하면 $\int_\Gamma f = \int_\Delta f$이다. 뒤 문장은 (1)의 (iii)에 의해 $\Gamma = (\gamma)$, $\Delta = (\delta)$, $\eta = \gamma$, $\theta = \delta$인 경우이다.

**(4)의 증명.** $y_0 = (\eta(0), 0)$이라 하자. [[path-lifting|경로 들어올림]]의 (4)에 의해 $y_0$에서 시작하는 $\eta(0)$의 상수 연속 경로의 들어올림의 끝점은 $y_0$이다. $\eta$의 들어올림의 끝점은 (2)에 의해 $(\eta(1), \int_\Gamma f)$이고, [[homotopy-lifting|호모토피 들어올림]]의 (3)의 (iii)에 의해 이 끝점은 $y_0$과 같다. 따라서 $\int_\Gamma f = 0$이다.
:::

## 예시와 반례

:::example[위쪽 반원과 꺾은선]
$G = \mathbb{C} - \{0\}$, $f(z) = 1/z$라 합시다. $s \in [0, 1]$에서 $\alpha(s) = \exp(\pi i s)$인 위쪽 반원은 $1$에서 $-1$로 가고, 경로열 $\Gamma = (\sigma_{1,i}, \sigma_{i,-1})$은 $1$에서 $i$를 거쳐 $-1$로 가는 꺾은선입니다. $\theta$를 $\Gamma$를 이어 매긴 연속 경로라 합시다. $0 < s < 1$이라 합시다. $\alpha(s)$의 허수부 $\sin(\pi s)$([[cosine-and-sine|코사인과 사인]])는 $s \le \frac{1}{2}$이면 [[definition-of-pi|원주율]]의 (3)의 (i)에 의해 양수이고, $s > \frac{1}{2}$이면 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\cos(\pi s - \frac{\pi}{2})$와 같으므로 [[definition-of-pi|원주율]]의 (2)의 (iii)에 의해 양수입니다. $\theta(s)$의 허수부도 양수입니다. 그래서 두 점을 잇는 선분은 $0$을 지나지 않습니다. $s = 0$과 $s = 1$에서는 두 점이 같고 그 점은 $0$이 아닙니다. 따라서 [[path-homotopy|경로 호모토피와 경로류]]의 (2)의 직선 호모토피로 $\alpha$는 $\theta$와 $G$에서 경로 호모토픽이고, (3)에 의해 두 적분은 같습니다. 반원 쪽은 $f(\alpha(s))\alpha'(s) = \pi i$이므로 $\int_\alpha f = \pi i$이고, 꺾은선을 따른 $\int_\Gamma \frac{1}{z}\,dz$도 $\pi i$입니다.
:::

:::counterexample[구멍을 사이에 둔 두 반원]
$G = \mathbb{C} - \{0\}$, $f(z) = 1/z$이고 $\beta(s) = \exp(-\pi i s)$가 아래쪽 반원이라 합시다. $\alpha$와 $\beta$는 시작점 $1$과 끝점 $-1$이 같지만 $\int_\alpha f = \pi i$이고 $\int_\beta f = -\pi i$입니다. (3)에 의해 두 경로는 $G$에서 경로 호모토픽이 아닙니다. $\mathbb{C}$에서는 경로 호모토픽이지만([[punctured-plane-not-simply-connected|원점을 뺀 복소평면의 기본군]]의 (5)), 그 호모토피는 $f$가 정의되지 않는 $0$을 지나야 합니다. 정리의 호모토피는 $f$가 정칙인 $G$ 안에서 이루어져야 합니다.
:::

:::counterexample[적분이 같다고 호모토픽인 것은 아니다]
$G = \mathbb{C} - \{0\}$에서 위의 두 반원 $\alpha$, $\beta$와 $f(z) = 1/z^2$을 봅시다. $f$는 $G$ 위에서 원시함수 $-1/z$를 가지므로 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (2)에 의해 두 적분은 모두 $-\frac{1}{-1} + \frac{1}{1} = 2$입니다. 그러나 두 경로는 $G$에서 경로 호모토픽이 아닙니다. (3)의 역은 정칙함수 하나를 보아서는 성립하지 않습니다.
:::

## 확인 질문

:::check[중간 단계의 경로도 C¹ 경로여야 하나요?]
아닙니다. 경로 호모토피는 연속함수 $F : [0, 1] \times [0, 1] \to G$이기만 하면 되고, 중간 단계 $F_t$는 연속 경로일 뿐입니다. $F_t$를 따른 경로 적분은 정의되지 않을 수 있습니다. 증명은 $F_t$의 적분 대신 $F_t$의 들어올림을 보았고, 들어올림은 모든 연속 경로에 있습니다.
:::

:::check[t 를 잡는 방법을 바꾸면 적분이 달라지나요?]
달라지지 않습니다. (2)의 끝점에는 $\int_\Gamma f$만 나오고 $t_1, \dots, t_{k-1}$은 나오지 않습니다. 그래서 (3)과 (4)의 가정은 이어 매긴 연속 경로 하나에서만 확인하면 됩니다.
:::

:::check[끝점을 고정하지 않으면 어떻게 되나요?]
$G = \mathbb{C}$, $f(z) = 1$로 두면 $\int_\gamma f = \gamma(1) - \gamma(0)$이므로 끝점을 움직이면 적분이 달라집니다. 경로 호모토피의 정의에서 모든 $t$에 대해 $F(0, t)$와 $F(1, t)$가 각각 한 점이라는 조건이 이런 경우를 막습니다. 증명에서는 이 조건 덕분에 두 들어올림의 끝점이 같습니다.
:::
