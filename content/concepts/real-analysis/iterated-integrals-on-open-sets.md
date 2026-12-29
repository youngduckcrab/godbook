---
title: 열린집합 위의 반복적분
title_en: Iterated Integrals on Open Sets
aliases: [열린집합 위의 푸비니 정리, 열린집합 위의 토넬리 정리, 곱꼴 함수의 적분, 이어 붙인 열린집합, Fubini theorem on open sets, Tonelli theorem for Riemann integrals, integral of a product function]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "두 열린집합 V, W 를 이어 붙인 열린집합 위의 적분을 한 변수 묶음씩 차례로 적분하여 구한다. 0 이상인 함수에서는 모든 단면의 적분이 유한하고 그 값이 상자마다 적분가능한 함수를 이루면 [0, ∞] 에서 두 값이 같다. 이 가정을 만족하는 함수로 절댓값을 누를 수 있으면 부호가 있는 함수에서도 같다. 한 점의 둘레마다 한 함수로 누르는 조건이 이 가정을 확인하는 방법이고, 곱꼴 함수의 적분은 두 적분의 곱이다."
requires: [rn-identifications-and-concatenation, closed-box-in-rn, integral-on-an-open-set, extended-nonnegative-reals, decreasing-limits-of-integrals, partition-of-a-box, riemann-integral-on-a-box, fubini-theorem-on-a-box, properties-of-integral-over-jordan-sets, iterated-integrals-on-a-box, uniform-limit-of-continuous-maps, limit-of-sum-and-product]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.2절 Iterated integrals and the Fubini theorem, Example 10.2.1 (p.103–104), Theorem 10.2.2 (p.104–106), Theorem 10.2.3 과 그 뒤의 문단 (p.106); 10.2.1 소절 Exercises, Exercise 10.2.5–10.2.9 (p.107); 10.7.1 소절 Exercises, Exercise 10.7.6 의 힌트 (p.138)"
    checked: original
    note: "출처 Theorem 10.2.2 와 10.2.3 은 닫힌 직사각형 R × S 위의 리만 적분가능한 함수에 대하여 단면의 하적분과 상적분이 적분가능하고 그 적분이 중적분과 같다는 것이고, 단면이 적분가능하면 익숙한 반복적분의 등식이 나온다고 덧붙인다(p.104, p.106). 이 항목의 증명은 그 등식을 정해진 소진열의 작은 상자마다 쓰고, 0 으로 줄어드는 함수열의 적분 항목으로 극한을 잡는다. (1)–(5)의 진술과 극한의 단계는 이 사이트가 증명한 것이다. 콤팩트 조르당 가측 집합의 증가하는 합집합에서 극한을 잡는 길은 Exercise 10.7.6 의 힌트(p.138)와 같다. Exercise 10.2.5(p.107)는 연속함수 g, h 의 곱 g(x)h(y) 의 적분이 두 적분의 곱이라는 것을 보이라고 하며, (4)는 그것을 상자마다 적분가능한 함수와 열린집합으로 옮긴 것이다. 반례 '두 순서의 값이 다른 함수'의 함수는 Exercise 10.2.6(p.107)의 것이고, 그 연습문제는 두 반복적분을 계산하라고 하며 적분을 ε → 0+ 의 극한으로 읽으라고 덧붙인다. 반례 '한 단면이 적분가능하지 않은 함수'는 Theorem 10.2.2 앞의 Example 10.2.1(p.103–104)의 함수이며, 정의역을 열린 상자로 바꾸었다. 출처도 이 함수가 적분가능하지만 x = 1/2 의 단면이 적분가능하지 않다는 것을 보이고, 그 때문에 하적분과 상적분을 쓴다고 한다. Exercise 10.2.9(p.107)는 적분가능하지만 y 가 유리수인 단면이 적분가능하지 않은 함수이고, Exercise 10.2.8(p.107)은 한 순서의 반복적분만 있고 적분가능하지 않은 함수를 다룬다. 앞의 것은 이 반례와 같은 발상이다. (4)의 증명에서 한 묶음의 변수에만 따르는 함수가 적분가능하다는 것은 Exercise 10.2.7(p.107)과 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$, $l$은 자연수이고, $V \subseteq \mathbb{R}^k$, $W \subseteq \mathbb{R}^l$은 열린집합이다(공집합이어도 된다). 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 것이고, 이어 붙인 닫힌 상자 $R \frown S$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (8)의 것이다. 상자마다 적분가능, 절대적분가능, $\int_U f$, 정해진 소진열 $(E_m(U))$, $U$에서 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, $[0, \infty]$와 $0 \cdot \infty = 0$은 [[extended-nonnegative-reals]]의 것이다. $A \subseteq \mathbb{R}^k$, $B \subseteq \mathbb{R}^l$에 대하여
$$
A \frown B = \{x \frown y : x \in A,\ y \in B\}
$$
로 쓴다. $f : V \frown W \to \mathbb{R}$와 $x \in V$에 대하여, $y$에서의 값이 $f(x \frown y)$인 함수 $W \to \mathbb{R}$를 $f_x$로 쓰고 $x$에서의 **단면**이라 한다. 그 적분을 $\int_W f(x \frown y)\,dy$로도 쓴다.

**단면 조건.** $f : V \frown W \to \mathbb{R}$가 다음을 모두 만족할 때 $f$가 **단면 조건**을 만족한다고 하자. 이 이름은 이 항목에서 쓰려고 정한 것이다.

- $f$는 $V \frown W$에서 상자마다 적분가능하다.
- 모든 $x \in V$에서 $f_x$는 $W$에서 절대적분가능하다.
- $x$에서의 값이 $\int_W |f_x|$인 함수 $V \to \mathbb{R}$는 $V$에서 상자마다 적분가능하다.

다음이 성립한다.

1. (이어 붙인 열린집합)
   - (i) $V \frown W$는 $\mathbb{R}^{k+l}$의 열린집합이다. $V \frown W$에 포함되는 비퇴화 닫힌 상자는 정확히 $V$에 포함되는 비퇴화 닫힌 상자 $R$와 $W$에 포함되는 비퇴화 닫힌 상자 $S$에 대한 $R \frown S$이다.
   - (ii) 모든 자연수 $m$에서 $E_m(V \frown W) = E_m(V) \frown E_m(W)$이다.
   - (iii) $N$이 $V$에서 뺄 수 있는 집합이면 $N \frown W$는 $V \frown W$에서 뺄 수 있는 집합이고 $(V \frown W) - (N \frown W) = (V - N) \frown W$이다. $W$에서 뺄 수 있는 집합 $M$과 $V \frown M$도 같다.
2. (반복적분) $f$가 단면 조건을 만족한다고 하자.
   - (i) $x$에서의 값이 $g(x) = \int_W f_x$인 함수 $g : V \to \mathbb{R}$는 $V$에서 상자마다 적분가능하고, $[0, \infty]$에서
     $$
     \begin{aligned}
     &\int_{V \frown W} |f| \\
     &\quad = \int_V \Bigl(\int_W |f_x|\Bigr)\,dx
     \end{aligned}
     $$
     이다.
   - (ii) $0 \le f$이거나 $f$가 절대적분가능하면
     $$
     \begin{aligned}
     &\int_{V \frown W} f \\
     &\quad = \int_V \Bigl(\int_W f_x\Bigr)\,dx
     \end{aligned}
     $$
     이다. $f$가 절대적분가능하면 $g$도 절대적분가능하다. (i)에 의해 $f$가 절대적분가능한 것은 정확히 (i)의 오른쪽이 $\infty$보다 작을 때이다.
   - (iii) (눌린 함수) $h : V \frown W \to \mathbb{R}$가 상자마다 적분가능하고 모든 $x \in V$에서 $h_x$가 $W$에서 상자마다 적분가능하며 $|h| \le |f|$이면, $h$도 단면 조건을 만족한다.
3. (단면 조건의 확인) $f : V \frown W \to \mathbb{R}$가 상자마다 적분가능하고 모든 $x \in V$에서 $f_x$가 $W$에서 상자마다 적분가능하다고 하자. $V$의 모든 점 $p$에 대하여, $p \in \operatorname{Int} B$이고 $B \subseteq V$인 비퇴화 닫힌 상자 $B$와, $W$에서 상자마다 적분가능하고 $0 \le \varphi$, $\int_W \varphi < \infty$인 함수 $\varphi : W \to \mathbb{R}$가 있어 $B$의 모든 점 $x$와 $W$의 모든 점 $y$에서 $|f(x \frown y)| \le \varphi(y)$라 하자. 그러면 $f$는 단면 조건을 만족한다. 더욱이 $f$가 연속이면 $x$에서의 값이 $\int_W f_x$, $\int_W |f_x|$인 두 함수는 $V$에서 연속이다.
4. (곱꼴) $u : V \to \mathbb{R}$와 $w : W \to \mathbb{R}$가 상자마다 적분가능하면, $x \frown y$에서의 값이 $u(x)w(y)$인 함수 $f$는 $V \frown W$에서 상자마다 적분가능하다. $0 \le u$, $0 \le w$이면 $[0, \infty]$에서
   $$
   \begin{aligned}
   &\int_{V \frown W} u(x)w(y)\,d(x \frown y) \\
   &\quad = \int_V u \cdot \int_W w
   \end{aligned}
   $$
   이다. $u$와 $w$가 절대적분가능하면 $f$도 그렇고 같은 식이 성립한다. 거꾸로 $f$가 절대적분가능하고 $\int_V |u| \ne 0$이며 $\int_W |w| \ne 0$이면, $u$와 $w$는 절대적분가능하다.
5. (예외인 단면) $N$이 $V$에서 뺄 수 있는 집합이고, $f : V \frown W \to \mathbb{R}$가 상자마다 적분가능하며, $f$를 $(V - N) \frown W$로 제한한 함수가 ($V$를 $V - N$으로 바꾼) 단면 조건을 만족한다고 하자. $0 \le f$이거나 $f$가 절대적분가능하면
   $$
   \begin{aligned}
   &\int_{V \frown W} f \\
   &\quad = \int_{V - N} \Bigl(\int_W f(x \frown y)\,dy\Bigr)\,dx
   \end{aligned}
   $$
   이다. $N$의 점에서의 단면에는 아무 조건도 두지 않는다.
:::

:::english
$k$, $l$ are natural numbers and $V \subseteq \mathbb{R}^k$, $W \subseteq \mathbb{R}^l$ are open sets, possibly empty. The concatenation $x \frown y$, the concatenated closed box $R \frown S$, integrability on every box, absolute integrability, $\int_U f$, the standard exhaustion $(E_m(U))$, negligible relatively closed subsets, and $[0, \infty]$ with $0 \cdot \infty = 0$ are as in the corresponding entries. For $A \subseteq \mathbb{R}^k$ and $B \subseteq \mathbb{R}^l$ put
$$
A \frown B = \{x \frown y : x \in A,\ y \in B\}.
$$
For $f : V \frown W \to \mathbb{R}$ and $x \in V$, the **section** $f_x : W \to \mathbb{R}$ has value $f(x \frown y)$ at $y$; its integral is also written $\int_W f(x \frown y)\,dy$.

**Section condition.** In this entry we say that $f : V \frown W \to \mathbb{R}$ satisfies the **section condition** when all of the following hold.

- $f$ is integrable on every box of $V \frown W$.
- For every $x \in V$, $f_x$ is absolutely integrable on $W$.
- The function $V \to \mathbb{R}$ with value $\int_W |f_x|$ at $x$ is integrable on every box of $V$.

The following hold.

1. (Concatenated open sets)
   - (i) $V \frown W$ is open in $\mathbb{R}^{k+l}$. The nondegenerate closed boxes contained in $V \frown W$ are exactly the boxes $R \frown S$ with $R$ a nondegenerate closed box contained in $V$ and $S$ one contained in $W$.
   - (ii) $E_m(V \frown W) = E_m(V) \frown E_m(W)$ for every natural number $m$.
   - (iii) If $N$ is a negligible relatively closed subset of $V$, then $N \frown W$ is one of $V \frown W$, and $(V \frown W) - (N \frown W) = (V - N) \frown W$. The same holds for a negligible relatively closed subset $M$ of $W$ and $V \frown M$.
2. (Iterated integrals) Let $f$ satisfy the section condition.
   - (i) The function $g : V \to \mathbb{R}$ with $g(x) = \int_W f_x$ is integrable on every box of $V$, and in $[0, \infty]$
     $$
     \begin{aligned}
     &\int_{V \frown W} |f| \\
     &\quad = \int_V \Bigl(\int_W |f_x|\Bigr)\,dx.
     \end{aligned}
     $$
   - (ii) If $0 \le f$ or $f$ is absolutely integrable, then
     $$
     \begin{aligned}
     &\int_{V \frown W} f \\
     &\quad = \int_V \Bigl(\int_W f_x\Bigr)\,dx.
     \end{aligned}
     $$
     If $f$ is absolutely integrable, so is $g$. By (i), $f$ is absolutely integrable exactly when the right-hand side of (i) is less than $\infty$.
   - (iii) (Dominated functions) If $h : V \frown W \to \mathbb{R}$ is integrable on every box, $h_x$ is integrable on every box of $W$ for every $x \in V$, and $|h| \le |f|$, then $h$ also satisfies the section condition.
3. (Checking the section condition) Let $f : V \frown W \to \mathbb{R}$ be integrable on every box, and let $f_x$ be integrable on every box of $W$ for every $x \in V$. Suppose that for every point $p$ of $V$ there are a nondegenerate closed box $B \subseteq V$ with $p \in \operatorname{Int} B$ and a function $\varphi : W \to \mathbb{R}$, integrable on every box of $W$, with $0 \le \varphi$, $\int_W \varphi < \infty$ and $|f(x \frown y)| \le \varphi(y)$ for all $x \in B$ and $y \in W$. Then $f$ satisfies the section condition. If moreover $f$ is continuous, the two functions with values $\int_W f_x$ and $\int_W |f_x|$ at $x$ are continuous on $V$.
4. (Products) If $u : V \to \mathbb{R}$ and $w : W \to \mathbb{R}$ are integrable on every box, the function $f$ with value $u(x)w(y)$ at $x \frown y$ is integrable on every box of $V \frown W$. If $0 \le u$ and $0 \le w$, then in $[0, \infty]$
   $$
   \begin{aligned}
   &\int_{V \frown W} u(x)w(y)\,d(x \frown y) \\
   &\quad = \int_V u \cdot \int_W w.
   \end{aligned}
   $$
   If $u$ and $w$ are absolutely integrable, so is $f$ and the same formula holds. Conversely, if $f$ is absolutely integrable, $\int_V |u| \ne 0$ and $\int_W |w| \ne 0$, then $u$ and $w$ are absolutely integrable.
5. (Exceptional sections) Let $N$ be a negligible relatively closed subset of $V$, let $f : V \frown W \to \mathbb{R}$ be integrable on every box, and let the restriction of $f$ to $(V - N) \frown W$ satisfy the section condition (with $V$ replaced by $V - N$). If $0 \le f$ or $f$ is absolutely integrable, then
   $$
   \begin{aligned}
   &\int_{V \frown W} f \\
   &\quad = \int_{V - N} \Bigl(\int_W f(x \frown y)\,dy\Bigr)\,dx.
   \end{aligned}
   $$
   Nothing is required of the sections at points of $N$.
:::

## 직관

극장의 전체 수입을 셀 때, 좌석 하나하나의 값을 한꺼번에 더해도 되고, 줄마다 먼저 더한 뒤 줄의 합을 더해도 됩니다. 좌석이 유한 개이면 두 방법의 값은 늘 같습니다. 이 항목은 줄도 좌석도 끝없이 이어질 때 언제 그래도 되는지를 정리합니다.

값이 모두 $0$ 이상이면 걱정할 것은 하나뿐입니다. 줄마다의 합이 모든 줄에서 유한한 수로 정해지고, 그 수들을 다시 적분할 수 있어야 합니다. 단면 조건이 이것을 적은 것입니다. 전체 합이 $\infty$여도 등식은 $\infty = \infty$로 성립합니다.

값에 음수가 섞이면 먼저 절댓값으로 계산합니다. 절댓값의 반복적분이 유한하면 원래 함수에서도 순서를 나누어 적분해도 됩니다. 유한하지 않으면 줄부터 더한 값과 칸부터 더한 값이 다를 수 있습니다. 아래 반례가 그런 함수입니다.

단면 조건을 정의대로 확인하는 것은 번거롭습니다. (3)은 실제로 쓰기 좋은 꼴입니다. $x$가 한 점의 둘레에서만 움직일 때 모든 단면을 $y$만의 함수 $\varphi$ 하나로 누를 수 있으면 됩니다. $\varphi$는 둘레마다 달라도 됩니다.

## 증명

:::idea
상자 위의 푸비니 정리를 정해진 소진열의 작은 상자마다 쓰면, $W$ 대신 콤팩트 집합 $E_m(W)$에서 안쪽 적분을 한 등식을 얻습니다. 안쪽을 $W$ 전체로 넓힐 때 생기는 차이는 $x$의 함수로서 $m$에 따라 줄어들고 점마다 $0$으로 갑니다. [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]에 의해 그 차이의 적분도 $0$으로 갑니다. 부호가 있는 함수의 차이는 절댓값의 차이로 눌립니다.
:::

:::hint
$H(x) = \int_W |f_x|$, $H_m(x) = \int_{E_m(W)} |f_x|$로 두면 $\bigl|\int_W f_x - \int_{E_m(W)} f_x\bigr| \le H(x) - H_m(x)$입니다. 오른쪽을 $\delta_m(x)$라 하고 $V$의 상자 위에서 $\delta_m$의 적분이 어디로 가는지 보세요.
:::

:::proof
"상자 ($n$)", "분할 ($n$)", "적분 ($n$)", "푸비니 ($n$)", "성질 ($n$)", "열린 적분 ($n$)", "확장 ($n$)"은 차례로 [[closed-box-in-rn]], [[partition-of-a-box]], [[riemann-integral-on-a-box]], [[fubini-theorem-on-a-box]], [[properties-of-integral-over-jordan-sets]], [[integral-on-an-open-set]], [[extended-nonnegative-reals]]의 번호이다.

**1의 증명.** (i): $p \in V$, $q \in W$이면 $B(p, r) \subseteq V$, $B(q, r) \subseteq W$인 $r > 0$이 있고, [[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 (4)의 (i)과 (vi)에 의해 $B(p \frown q, r)$의 모든 점은 $\lVert x - p \rVert < r$, $\lVert y - q \rVert < r$인 $x \frown y$이므로 $V \frown W$에 든다. 비퇴화 닫힌 상자 $T \subseteq V \frown W$는 푸비니 (7)에 의해 비퇴화 닫힌 상자 $R$, $S$에 대한 $R \frown S$이고, $R$와 $S$는 공집합이 아니므로 $R \subseteq V$, $S \subseteq W$이다. 거꾸로는 상자 (8)이다.

(ii): $Q_m$과 같은 꼴의 $\mathbb{R}^k$, $\mathbb{R}^l$, $\mathbb{R}^{k+l}$의 상자를 $Q'$, $Q''$, $Q$라 하고 $m2^{m+1}$등분 균등 분할을 $\mathbf{P}'$, $\mathbf{P}''$, $\mathbf{P}$라 하면 $Q = Q' \frown Q''$이고 $\mathbf{P} = \mathbf{P}' \frown \mathbf{P}''$이다. 분할 (9)에 의해 $\mathbf{P}$의 작은 상자는 정확히 $\mathbf{P}'$의 작은 상자 $R_\alpha$와 $\mathbf{P}''$의 작은 상자 $S_\beta$에 대한 $R_\alpha \frown S_\beta$이고, 이것이 $V \frown W$에 포함되는 것은 정확히 $R_\alpha \subseteq V$이고 $S_\beta \subseteq W$일 때이다. 합집합을 잡으면 된다.

(iii): 이어 붙이기는 전단사이므로 집합의 등식이 성립하고, (i)에 의해 $(V - N) \frown W$는 열린집합이다. $T = R \frown S$가 $V \frown W$에 포함되는 비퇴화 닫힌 상자이면 $(N \frown W) \cap T = (N \cap R) \frown S$이다. $\varepsilon > 0$에 대하여 $N \cap R$를 부피의 합이 $\varepsilon/\operatorname{vol}(S)$보다 작은 유한 개의 닫힌 상자 $B_j$로 덮으면, $B_j \frown S$들은 $(N \cap R) \frown S$를 덮고 그 부피의 합은 상자 (8)에 의해 $\varepsilon$보다 작다. $V \frown M$도 같다.

**(소진열 위의 반복적분)** $f : V \frown W \to \mathbb{R}$가 상자마다 적분가능하고 모든 $x \in V$에서 $f_x$가 $W$에서 상자마다 적분가능하다고 하자. 자연수 $m$에 대하여 $G_m(x) = \int_{E_m(W)} f_x$로 두면, $G_m : V \to \mathbb{R}$는 상자마다 적분가능하고 모든 자연수 $j$, $m$에서
$$
\int_{E_j(V)} G_m = \int_{E_j(V) \frown E_m(W)} f \qquad (\ast)
$$
이다. $E_m(W)$를 이루는 작은 상자를 $S_\beta$라 하자(유한 개. 없으면 $G_m = 0$이고 ($\ast$)의 오른쪽은 공집합 위의 적분으로서 $0$이다). 서로 다른 둘의 교집합은 부피가 $0$이므로 성질 (5)에 의해 $G_m(x) = \sum_\beta \int_{S_\beta} f_x$이다. $R \subseteq V$가 비퇴화 닫힌 상자이면, $f$는 $R \frown S_\beta$에서, 모든 $x \in R$에서 $f_x$는 $S_\beta$에서 리만 적분가능하므로 푸비니 (3)에 의해 $x$에서의 값이 $\int_{S_\beta} f_x$인 함수는 $R$에서 리만 적분가능하고 그 적분은 $\int_{R \frown S_\beta} f$이다. 그래서 $G_m$은 $R$에서 리만 적분가능하고 $\int_R G_m = \sum_\beta \int_{R \frown S_\beta} f$이다. $R$를 $E_j(V)$를 이루는 작은 상자 $R_\alpha$로 두고 더하면, 서로 다른 $R_\alpha \frown S_\beta$의 교집합은 부피가 $0$이므로(좌표마다 보면 공집합이거나 퇴화 상자이다. 상자 (10)) 다시 성질 (5)에 의해 ($\ast$)를 얻는다.

**2의 증명.** $H(x) = \int_W |f_x|$, $H_m(x) = \int_{E_m(W)} |f_x|$, $\delta_m = H - H_m$으로 둔다. 단면 조건에 의해 $H$는 상자마다 적분가능하고, ($\ast$)의 앞 문장을 $|f|$에 쓰면 $H_m$도 그렇다. 열린 적분 (3)의 (i)에 의해 모든 $x \in V$에서 $H_m(x)$는 $m$에 따라 늘어나면서 $H(x)$로 수렴하므로, $0 \le \delta_{m+1} \le \delta_m$이고 $\delta_m$은 점마다 $0$으로 간다. [[decreasing-limits-of-integrals]]의 (1)에 의해 모든 $K \in \mathcal{K}(V)$에서
$$
\lim_{m \to \infty} \int_K \delta_m = 0 \qquad (\ast\ast)
$$
이다.

(i): 열린 적분 (3)의 (ii)에 의해 모든 $x \in V$에서 $|g(x) - G_m(x)| \le \delta_m(x)$이다. $R \subseteq V$를 비퇴화 닫힌 상자라 하자. $|g| \le H$이므로 $g$는 $R$에서 유계이고, $G_m - \delta_m \le g \le G_m + \delta_m$이므로 적분 (7)에 의해 $R$ 위의 $g$의 하적분은 $\int_R (G_m - \delta_m)$ 이상, 상적분은 $\int_R (G_m + \delta_m)$ 이하이다. 두 수의 차 $2\int_R \delta_m$은 ($\ast\ast$)에 의해 $0$으로 가므로 $g$의 상적분과 하적분은 같다. 곧 $g$는 상자마다 적분가능하다.

등식을 보이자. (1)의 (ii)와 ($\ast$)에 의해
$$
\begin{aligned}
&\int_{E_m(V \frown W)} |f| = \int_{E_m(V)} H_m \\
&\quad \le \int_{E_m(V)} H \le \int_V H
\end{aligned}
$$
이므로, 극한을 잡으면 $\int_{V \frown W} |f| \le \int_V H$이다. 거꾸로 $j \le m$이면 $E_j(V) \frown E_m(W) \subseteq E_m(V \frown W)$이므로
$$
\begin{aligned}
&\int_{E_j(V)} H = \int_{E_j(V)} H_m + \int_{E_j(V)} \delta_m \\
&\quad \le \int_{V \frown W} |f| + \int_{E_j(V)} \delta_m
\end{aligned}
$$
이다. 오른쪽이 $\infty$이면 할 일이 없고, 아니면 $j$를 두고 $m$을 크게 하여 ($\ast\ast$)로 $\int_{E_j(V)} H \le \int_{V \frown W} |f|$를 얻는다. $j$에 대한 극한을 잡으면 $\int_V H \le \int_{V \frown W} |f|$이다.

(ii): $0 \le f$이면 (i)의 식이 그것이다. $f$가 절대적분가능하다고 하자. (i)에 의해 $\int_V H < \infty$이고, $|g| \le H$이므로 $g$는 절대적분가능하다(열린 적분 (4)의 (iii)). ($\ast$)에 의해
$$
\begin{aligned}
&\Bigl|\int_{E_m(V)} g - \int_{E_m(V \frown W)} f\Bigr| \\
&\quad = \Bigl|\int_{E_m(V)} (g - G_m)\Bigr| \\
&\quad \le \int_{E_m(V)} \delta_m \\
&\quad = \int_{E_m(V)} H - \int_{E_m(V \frown W)} |f|
\end{aligned}
$$
이다. $m$을 크게 하면 마지막 식은 $\int_V H - \int_{V \frown W} |f| = 0$으로 가고, 왼쪽은 $\bigl|\int_V g - \int_{V \frown W} f\bigr|$로 간다(열린 적분 (3)의 (ii)).

(iii): 열린 적분 (4)의 (iii)에 의해 $h_x$는 절대적분가능하다. 남은 것은 $x$에서의 값이 $\int_W |h_x|$인 함수가 상자마다 적분가능하다는 것이다. $|h|$에 대한 $G_m$을 $G'_m$이라 하면, $0 \le |f_x| - |h_x|$이므로
$$
\begin{aligned}
&0 \le \int_W |h_x| - G'_m(x) \\
&\quad \le H(x) - H_m(x) = \delta_m(x)
\end{aligned}
$$
이다. $G'_m$은 ($\ast$)의 앞 문장에 의해 상자마다 적분가능하므로, (i)에서 $g$를 다룬 것과 같은 끼우기로 $x$에서의 값이 $\int_W |h_x|$인 함수는 상자마다 적분가능하다.

**3의 증명.** 모든 $x \in V$는 어떤 $B$의 점이므로 $f_x$는 절대적분가능하다(열린 적분 (4)의 (iii)). $p \in V$라 하고 가정의 $B$, $\varphi$를 잡아 $\varepsilon_m = \int_W \varphi - \int_{E_m(W)} \varphi$로 두면 $\varepsilon_m$은 $0$으로 수렴한다. $x \in B$이면 $0 \le \varphi - |f_x|$이므로
$$
\begin{aligned}
&0 \le \int_W |f_x| - \int_{E_m(W)} |f_x| \\
&\quad \le \varepsilon_m
\end{aligned}
$$
이다. $x$에서의 값이 $H_m(x) = \int_{E_m(W)} |f_x|$인 함수는 $B$에서 리만 적분가능하므로, $H(x) = \int_W |f_x|$는 $B$에서 유계이고 적분 (7)에 의해 $B$ 위의 $H$의 상적분과 하적분의 차는 $\varepsilon_m \operatorname{vol}(B)$ 이하이다. $m$은 아무 자연수이므로 $H$는 $B$에서 리만 적분가능하다. $p$는 $V$의 아무 점이므로 열린 적분 (2)의 (iii)에 의해 $H$는 상자마다 적분가능하고, $f$는 단면 조건을 만족한다.

$f$가 연속이라 하자. $E_m(W)$를 이루는 작은 상자 $S_\beta$마다 [[iterated-integrals-on-a-box]]의 (1)을 $B \frown S_\beta$에 쓰면 $H_m$과 $G_m$은 $B$에서 연속이다. $B$의 모든 점에서 $|H - H_m| \le \varepsilon_m$이고 $|g - G_m| \le \varepsilon_m$이므로(열린 적분 (3)의 (ii)), 연속함수의 고른 극한 $H$, $g$는 $B$에서 연속이다([[uniform-limit-of-continuous-maps|연속 사상의 고른 극한]]). $p \in \operatorname{Int} B$이므로 두 함수는 $V$의 함수로서 $p$에서 연속이다.

**4의 증명.** $x \frown y$에서의 값이 $u(x)$인 함수를 $\tilde{u}$라 하자. $R \frown S \subseteq V \frown W$를 비퇴화 닫힌 상자, $\mathbf{P}$를 $R$의 분할, $\mathbf{Q}$를 작은 상자가 $S$ 하나뿐인 $S$의 분할이라 하면(분할 (6)), 분할 (9)에 의해 $\mathbf{P} \frown \mathbf{Q}$의 작은 상자는 $R_\alpha \frown S$이고 그 위에서 $\tilde{u}$의 상한과 하한은 $R_\alpha$에서 $u$의 것과 같다. 그래서 $\tilde{u}$의 $\mathbf{P} \frown \mathbf{Q}$에 대한 상합과 하합의 차는 $u$의 $\mathbf{P}$에 대한 것의 $\operatorname{vol}(S)$배이고, 적분 (9)에 의해 $\tilde{u}$는 $R \frown S$에서 리만 적분가능하다. $x \frown y$에서의 값이 $w(y)$인 함수도 같으므로, 두 함수의 곱 $f$는 상자마다 적분가능하다(열린 적분 (2)의 (iv)). $f_x = u(x)w$도 $W$에서 그렇고 $G_m(x) = u(x)\int_{E_m(W)} w$이므로, (1)의 (ii)와 ($\ast$)에 의해
$$
\begin{aligned}
&\int_{E_m(V \frown W)} f \\
&\quad = \int_{E_m(V)} u \cdot \int_{E_m(W)} w
\end{aligned}
$$
이다.

$0 \le u$, $0 \le w$라 하고 $a_m = \int_{E_m(V)} u$, $b_m = \int_{E_m(W)} w$, $a = \int_V u$, $b = \int_W w$로 두자. 단조증가하는 $a_m$, $b_m$의 극한이 $a$, $b$이고 $a_mb_m$의 극한이 $\int_{V \frown W} f$이므로 $a_mb_m$의 극한이 $ab$임을 보이면 된다. $a$, $b$가 실수이면 [[limit-of-sum-and-product]]이다. $a = 0$이면 모든 $a_m$이 $0$이고 $ab = 0$이다. $a = \infty$이고 $0 < b$이면, $0 < b_M$인 $M$을 잡아 $M \le m$에서 $a_mb_M \le a_mb_m$이므로 극한은 $\infty = ab$이다. $a$와 $b$를 바꾸어도 같다.

$u$, $w$가 절대적분가능하면 $|f(x \frown y)| = |u(x)||w(y)|$이므로 앞의 결과에 의해 $\int_{V \frown W} |f| = \int_V |u| \cdot \int_W |w| < \infty$이고, 위의 등식에서 $m$을 크게 하면 $\int_{V \frown W} f = \int_V u \cdot \int_W w$이다(열린 적분 (3)의 (ii)). 마지막 문장도 이 등식에서 나온다. 두 인자가 $0$이 아니고 하나가 $\infty$이면 곱이 $\infty$이기 때문이다.

**5의 증명.** (1)의 (iii)에 의해 $N \frown W$는 $V \frown W$에서 뺄 수 있는 집합이고 그것을 뺀 나머지는 $(V - N) \frown W$이다. 열린 적분 (6)의 (ii)에 의해 $\int_{V \frown W} f = \int_{(V - N) \frown W} f$이고, $f$가 $V \frown W$에서 절대적분가능하면 $(V - N) \frown W$에서도 그렇다. 오른쪽에 (2)의 (ii)를 쓴다.
:::

## 예시와 반례

:::example[두 순서로 계산하는 적분]
$V = W = (0, \infty)$에서 $f(x, y) = x e^{-x(1 + y)}$를 봅시다. 여기서는 $xe_1 \frown ye_1$에서의 값을 $f(x, y)$로 적었습니다. $f$는 연속이고 $0$보다 큽니다. $0 < a < b$이고 $a \le x \le b$이면 $f(x, y) \le b e^{-a(1 + y)}$이고 오른쪽의 $y$에 대한 적분은 유한하므로, (3)에 의해 $f$는 단면 조건을 만족합니다. 안쪽 적분은
$$
\begin{aligned}
&\int_0^\infty x e^{-x(1 + y)}\,dy \\
&\quad = e^{-x}
\end{aligned}
$$
이고 이것을 $x$로 적분하면 $1$입니다. 그래서 (2)에 의해 $\int_{V \frown W} f = 1$입니다. $x$로 먼저 적분하면 안쪽 값은 $\dfrac{1}{(1 + y)^2}$이고 $y$로 적분한 값은 역시 $1$입니다.
:::

:::example[한 점에서만 단면의 적분이 무한대인 함수]
$V = (-1, 1)$, $W = (0, \infty)$에서 $|x|\,y^2 < 1$이면 $f(x, y) = 1$, 아니면 $f(x, y) = 0$이라 합시다. $V \frown W$의 상자 안에서 $f$는 곡선 $|x| = \dfrac{1}{y^2}$ 위에서만 불연속이고, 이 곡선은 상자 안에서 연속함수의 그래프 둘이므로 부피가 $0$입니다. 그래서 $f$는 상자마다 적분가능합니다.

$x \ne 0$이면 단면의 적분은 $\dfrac{1}{\sqrt{|x|}}$이지만 $x = 0$이면 단면이 상수 $1$이어서 적분이 $\infty$입니다. $f$는 단면 조건을 만족하지 않습니다. $N = \{0\}$을 빼면 만족하므로 (5)에 의해
$$
\begin{aligned}
&\int_{V \frown W} f \\
&\quad = \int_{V - N} \frac{dx}{\sqrt{|x|}} = 4
\end{aligned}
$$
입니다.
:::

:::counterexample[두 순서의 값이 다른 함수]
$V = W = (0, 1)$에서
$$
f(x, y) = \frac{x^2 - y^2}{(x^2 + y^2)^2}
$$
을 봅시다. $y$로 미분하면 $f$가 되는 함수는 $\dfrac{y}{x^2 + y^2}$이므로 $\int_0^1 f(x, y)\,dy = \dfrac{1}{1 + x^2}$이고, 이것을 $x$로 적분하면 $\dfrac{\pi}{4}$입니다. $x$와 $y$의 역할을 바꾸면 부호가 바뀌므로 다른 순서의 값은 $-\dfrac{\pi}{4}$입니다.

$f$는 단면 조건을 만족하지만 절대적분가능하지 않습니다. $0 < y < x$에서 $f > 0$이므로
$$
\begin{aligned}
&\int_0^1 |f(x, y)|\,dy \\
&\quad \ge \int_0^x f(x, y)\,dy = \frac{1}{2x}
\end{aligned}
$$
이고, 오른쪽의 $(0, 1)$ 위의 적분은 $\infty$입니다. (2)의 (ii)에서 부호가 있는 함수에 절대적분가능을 요구하는 까닭입니다.
:::

:::counterexample[한 단면이 적분가능하지 않은 함수]
$V = W = (0, 1)$에서 $x = \tfrac{1}{2}$이고 $y$가 유리수이면 $f(x, y) = 1$, 나머지에서 $f(x, y) = 0$이라 합시다. $f$는 선분 하나 밖에서 $0$이므로 상자마다 적분가능하고 $\int_{V \frown W} f = 0$입니다. 그러나 $x = \tfrac{1}{2}$에서의 단면은 유리수의 지시함수이고 상자마다 적분가능하지 않아서 $\int_W f_x$가 없습니다. $N = \{\tfrac{1}{2}\}$을 빼고 (5)를 쓰면 $0$이 나옵니다. $f$가 상자마다 적분가능하다는 것에서 단면이 그렇다는 것이 나오지 않으므로, 단면 조건에 단면에 대한 문장을 따로 둡니다.
:::

## 확인 질문

:::check[(4)에서 $\int_V u = 0$이고 $\int_W w = \infty$이면 곱꼴 함수의 적분은 얼마인가?]
$0$입니다. $[0, \infty]$의 약속 $0 \cdot \infty = 0$과 맞습니다. 모든 $m$에서 $\int_{E_m(V)} u = 0$이므로 $E_m(V \frown W)$ 위의 적분도 $0$이고, 그 극한이 $0$입니다. 예를 들어 $u$가 한 점에서만 $1$이고 $w$가 $\mathbb{R}$에서 상수 $1$이면 $f$는 직선 하나에서만 $1$입니다.
:::

:::check[$f$가 $V \frown W$에서 연속이고 $0$ 이상이며 $\int_{V \frown W} f < \infty$이면 단면 조건은 저절로 성립하는가?]
아닙니다. 첫 조건은 연속이므로 성립하지만, 어떤 $x$에서 단면의 적분이 $\infty$일 수 있습니다. 위의 예 '한 점에서만 단면의 적분이 무한대인 함수'에서 끊어진 곳을 이어 연속인 함수로 바꾸어도 $x = 0$의 단면은 상수 $1$로 남습니다. 예를 들어 $f(x, y) = e^{-|x| y^2}$는 연속이고 $x \ne 0$에서 단면의 적분이 $\dfrac{1}{\sqrt{|x|}}$의 상수배이지만 $x = 0$에서는 $\infty$입니다. $x = 0$을 빼고 (5)를 쓰면 전체 적분이 유한한 것을 알 수 있습니다.
:::
