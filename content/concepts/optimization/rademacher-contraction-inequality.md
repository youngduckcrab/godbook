---
title: 라데마허 복잡도의 수축 부등식
title_en: The Contraction Inequality for Rademacher Complexity
aliases: [수축 부등식, 탈라그랑의 수축 보조정리, contraction principle, contraction lemma, Talagrand's contraction lemma, Ledoux–Talagrand contraction inequality]
kind: theorem
field: optimization
msc: ["68Q32", "60E15"]
level: undergrad
summary: 집합의 각 좌표에 립시츠 함수를 씌우면 라데마허 복잡도는 립시츠 상수의 배수를 넘지 못한다. 좌표마다 다른 함수를 씌워도 되고 영점에서의 값은 아무래도 좋다. 이 부등식으로 손실함수를 씌운 함수류의 복잡도를 손실을 씌우기 전의 복잡도로 막는다.
requires: [rademacher-complexity, lipschitz-continuity, upper-bound-and-supremum, sum-over-a-finite-set, norm-in-inner-product-space, mathematical-induction, absolute-value]
proof: full
sources:
  - ref: ma-machine-learning-theory-notes
    loc: "5.1.2 Formalizing margin theory, Lemma 5.3, (5.6), (5.8)–(5.9) p.49"
    checked: original
    note: "Lemma 5.3 은 함수 하나를 모든 자리에 씌운 경우를 진술만 적는다. 여기서는 자리마다 다른 함수를 허락하고 한 좌표씩 바꾸어 증명한다. 부호에 라벨을 곱해도 평균이 같다는 (3)은 (5.8)과 (5.9) 사이에서 쓰인다."
  - ref: liang-statistical-learning-theory
    loc: "3.8 Rademacher complexity (Lecture 6) 의 성질 목록, Lipschitz composition p.71, 3.12 Norm-constrained hypothesis classes (Lecture 7), (268)–(270) p.85"
    checked: original
    note: "라데마허 복잡도의 성질을 늘어놓은 목록에 같은 부등식이 있고, 증명은 Ledoux 와 Talagrand 의 책의 Corollary 3.17 에 맡긴다. p.85 는 힌지 손실이 1-립시츠이므로 이 부등식을 쓸 수 있고(예시 '라벨에 따라 다른 손실') 0–1 손실은 립시츠가 아니므로 쓸 수 없다고(반례 '부호 함수를 씌우면') 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $A \subseteq \mathbb{R}^n$은 공집합이 아닌 유계집합이며, $L \ge 0$은 실수이다. 라데마허 복잡도 $\mathfrak{R}(A)$, 함수류의 값의 집합 $F(u)$와 경험 라데마허 복잡도 $\mathfrak{R}_u(F)$는 [[rademacher-complexity|라데마허 복잡도]]의 것이고, 립시츠 상수는 [[lipschitz-continuity|립시츠 연속]]의 것이다. 다음이 성립한다.

1. (좌표마다 씌우기) $\varphi_1, \dots, \varphi_n : \mathbb{R} \to \mathbb{R}$가 모두 $L$을 립시츠 상수로 갖는 함수이고
   $$
   \begin{aligned}
   &\varphi(A) = \\
   &\quad \{(\varphi_1(a_1), \dots, \varphi_n(a_n)) : a \in A\}
   \end{aligned}
   $$
   이라 하자. $\varphi(A)$는 공집합이 아닌 유계집합이고
   $$
   \mathfrak{R}(\varphi(A)) \le L\,\mathfrak{R}(A)
   $$
   이다.
2. (함수류에 씌우기) $U$가 집합, $F$가 $U$에서 $\mathbb{R}$로의 함수의 공집합이 아닌 집합, $u \in U^n$이고 $F(u)$가 유계라 하자. $\psi : U \times \mathbb{R} \to \mathbb{R}$가 모든 $v \in U$와 $r, r' \in \mathbb{R}$에서 $|\psi(v, r) - \psi(v, r')| \le L|r - r'|$을 만족하고, $f \in F$마다 $v$에서의 값이 $\psi(v, f(v))$인 함수를 $\psi_f$라 하자. $G = \{\psi_f : f \in F\}$이면 $G(u)$는 유계이고 $\mathfrak{R}_u(G) \le L\,\mathfrak{R}_u(F)$이다.
3. (부호 곱하기) $y_1, \dots, y_n \in \{1, -1\}$이면
   $$
   \begin{aligned}
   &\mathfrak{R}(\{(y_1a_1, \dots, y_na_n) : a \in A\}) \\
   &\quad = \mathfrak{R}(A)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be a natural number, let $A \subseteq \mathbb{R}^n$ be a nonempty bounded set, and let $L \ge 0$ be a real number. The Rademacher complexity $\mathfrak{R}(A)$, the set of values $F(u)$ of a class of functions and its empirical Rademacher complexity $\mathfrak{R}_u(F)$ are as in the entry on Rademacher complexity. The following hold.

1. (Applying functions to the coordinates) Let $\varphi_1, \dots, \varphi_n : \mathbb{R} \to \mathbb{R}$ be functions that all have $L$ as a Lipschitz constant, and put
   $$
   \begin{aligned}
   &\varphi(A) = \\
   &\quad \{(\varphi_1(a_1), \dots, \varphi_n(a_n)) : a \in A\}.
   \end{aligned}
   $$
   Then $\varphi(A)$ is nonempty and bounded, and
   $$
   \mathfrak{R}(\varphi(A)) \le L\,\mathfrak{R}(A).
   $$
2. (Applying a function to a class) Let $U$ be a set, $F$ a nonempty set of functions from $U$ to $\mathbb{R}$, and $u \in U^n$ with $F(u)$ bounded. Let $\psi : U \times \mathbb{R} \to \mathbb{R}$ satisfy $|\psi(v, r) - \psi(v, r')| \le L|r - r'|$ for all $v \in U$ and $r, r' \in \mathbb{R}$, and for $f \in F$ let $\psi_f$ be the function with value $\psi(v, f(v))$ at $v$. If $G = \{\psi_f : f \in F\}$, then $G(u)$ is bounded and $\mathfrak{R}_u(G) \le L\,\mathfrak{R}_u(F)$.
3. (Multiplying by signs) If $y_1, \dots, y_n \in \{1, -1\}$, then
   $$
   \begin{aligned}
   &\mathfrak{R}(\{(y_1a_1, \dots, y_na_n) : a \in A\}) \\
   &\quad = \mathfrak{R}(A).
   \end{aligned}
   $$
:::

## 직관

라데마허 복잡도는 집합 $A$에서 벡터를 골라 제멋대로인 부호 $\sigma$를 얼마나 잘 흉내 낼 수 있는지를 잽니다. 흉내를 내려면 한 좌표에서 $A$의 벡터들이 서로 다른 값을 가져야 합니다. 립시츠 상수가 $L$인 함수를 씌우면 두 값의 차이가 $L$배보다 더 벌어지지 않으므로, 흉내 내는 힘도 $L$배를 넘지 못할 것입니다. (1)이 이 생각을 확인합니다.

이 말이 아주 뻔하지는 않습니다. $\varphi$가 차이를 줄여 놓으면서 벡터들의 생김새를 바꾸기 때문입니다. 한 좌표만 바꾸는 경우로 쪼개면 이야기가 쉬워집니다. 다른 좌표의 부호를 모두 정해 두고 한 좌표의 부호만 $1$과 $-1$을 오갈 때, 두 상한의 합에는 그 좌표의 값이 $\varphi(a_i) - \varphi(a'_i)$라는 차이로만 들어갑니다. 차이만 나오므로 $\varphi$의 높이는 상관이 없고, 그래서 $\varphi_i(0) = 0$ 같은 가정이 필요 없습니다.

쓰임은 (2)에 있습니다. 배우는 문제에서는 함수 $f$의 값에 손실함수를 씌운 것의 복잡도를 알아야 하는데, 손실은 라벨에 따라 모양이 달라집니다. 자리마다 다른 함수를 씌워도 되므로 라벨이 섞여 있어도 괜찮습니다.

## 증명

:::idea
좌표를 하나씩 바꾼다. 나머지 부호를 정해 두고 한 좌표의 부호가 $1$일 때와 $-1$일 때를 짝지으면, $\varphi_k(a_k) - \varphi_k(a'_k) \le L|a_k - a'_k|$만으로 충분하다. 절댓값은 $a$와 $a'$의 자리를 바꾸어 없앤다.
:::

:::hint
유계인 함수 $g : A \to \mathbb{R}$에 대하여 $\sup_a (g(a) + \varphi_k(a_k)) + \sup_a (g(a) - \varphi_k(a_k))$를 $a, a' \in A$에 대한 상한 하나로 써 봅시다.
:::

:::hint
$a_k \ge a'_k$인 경우와 $a_k < a'_k$인 경우를 나누면, 어느 쪽이든 $\sup_a (g(a) + La_k) + \sup_a (g(a) - La_k)$ 이하입니다.
:::

:::proof
**(1).** $r$가 모든 $a \in A$에서 $\lVert a \rVert \le r$인 실수이면 $|a_i| \le r$이고 $|\varphi_i(a_i)| \le |\varphi_i(0)| + Lr$이므로 $\varphi(A)$는 유계이다.

**한 좌표.** $g : A \to \mathbb{R}$가 유계인 함수이고 $1 \le k \le n$이라 하자. 다음을 보인다.
$$
\begin{aligned}
&\sup_{a \in A} \bigl(g(a) + \varphi_k(a_k)\bigr) \\
&\qquad + \sup_{a \in A} \bigl(g(a) - \varphi_k(a_k)\bigr) \\
&\quad \le \sup_{a \in A} \bigl(g(a) + La_k\bigr) \\
&\qquad + \sup_{a \in A} \bigl(g(a) - La_k\bigr)
\end{aligned}
$$
오른쪽을 $M$이라 하자. $a, a' \in A$이면
$$
\begin{aligned}
&g(a) + \varphi_k(a_k) + g(a') - \varphi_k(a'_k) \\
&\quad \le g(a) + g(a') + L|a_k - a'_k|
\end{aligned}
$$
이다. $a_k \ge a'_k$이면 마지막 줄은 $(g(a) + La_k) + (g(a') - La'_k) \le M$이다. $a_k < a'_k$이면 $(g(a') + La'_k) + (g(a) - La_k) \le M$이다. $a$와 $a'$은 서로 상관없이 움직이므로, $a'$을 정해 두고 $a$에 대한 상한을, 이어서 $a'$에 대한 상한을 잡으면 원하는 부등식이다.

**한 좌표씩 바꾸기.** $0 \le k \le n$인 정수 $k$마다
$$
\begin{aligned}
S_k = \sum_{\sigma} \sup_{a \in A} \Bigl( &\sum_{i=1}^{k} \sigma_iLa_i \\
&+ \sum_{i=k+1}^{n} \sigma_i\varphi_i(a_i) \Bigr)
\end{aligned}
$$
라 하자. 바깥의 합은 $\sigma \in \{-1, 1\}^n$에 대한 것이다. $1 \le k \le n$일 때 $S_{k-1} \le S_k$임을 보인다. $k$번째가 아닌 부호 $n - 1$개를 정해 두고, 안쪽의 합에서 $k$번째 항을 뺀 나머지를 $g(a)$라 하자. $A$와 $\varphi(A)$가 유계이므로 $g$는 유계이고, $g$는 $S_{k-1}$과 $S_k$에서 같다. $\sigma_k = 1$인 항과 $\sigma_k = -1$인 항을 묶으면 $S_{k-1}$의 두 항의 합은 위 부등식의 왼쪽이고 $S_k$의 두 항의 합은 오른쪽이다. 정해 둔 부호 $2^{n-1}$가지에 대하여 더하면 $S_{k-1} \le S_k$이다.

따라서 $S_0 \le S_n$이다. 라데마허 복잡도의 정의에 의해 $S_0 = 2^nn\,\mathfrak{R}(\varphi(A))$이고, 라데마허 복잡도의 (3)에 의해 $S_n = 2^nn\,\mathfrak{R}(\{La : a \in A\}) = 2^nn\,L\,\mathfrak{R}(A)$이다. $2^nn$으로 나눈다.

**(2).** $\varphi_i(r) = \psi(u_i, r)$로 정하면 $\varphi_i$는 $L$을 립시츠 상수로 갖고, $G(u) = \varphi(F(u))$이다. (1)을 $A = F(u)$에 쓴다.

**(3).** $\sigma$를 $(\sigma_1y_1, \dots, \sigma_ny_n)$으로 보내는 함수는 두 번 쓰면 제자리로 돌아오므로 $\{-1, 1\}^n$에서 자신으로의 전단사이다. $\sum_i \sigma_i(y_ia_i) = \sum_i (\sigma_iy_i)a_i$이므로 정의의 합에서 항의 순서만 바뀐다.
:::

## 예시와 반례

:::example[절댓값을 씌우면]
$n = 1$이고 $A = \{-1, 1\}$이면 $\mathfrak{R}(A) = \tfrac{1}{2}(1 + 1) = 1$입니다. 절댓값 함수는 $1$을 립시츠 상수로 갖고 $\varphi(A) = \{1\}$이므로 $\mathfrak{R}(\varphi(A)) = 0$입니다. 복잡도가 크게 줄어들 수 있습니다. $\varphi(t) = Lt$이면 (1)에서 등호가 성립하므로 상수 $L$을 줄일 수는 없습니다.
:::

:::example[라벨에 따라 다른 손실]
$U = X \times \{1, -1\}$이고 $f$가 $X$에서 $\mathbb{R}$로의 함수일 때, $v = (x, y)$에서 $\psi(v, r) = \max\{0, 1 - yr\}$라 합시다. $|yr - yr'| = |r - r'|$이므로 $L = 1$로 둘 수 있습니다. (2)에 의해 이 손실을 씌운 함수류의 경험 라데마허 복잡도는 $f$들의 것 이하입니다. 라벨이 $1$인 자리와 $-1$인 자리에서 씌우는 함수의 모양이 다르지만 상관없습니다.
:::

:::counterexample[부호 함수를 씌우면]
$n = 1$, $0 < \varepsilon < 1$, $A = \{-\varepsilon, \varepsilon\}$이면 $\mathfrak{R}(A) = \varepsilon$입니다. $t > 0$이면 $\varphi(t) = 1$, $t \le 0$이면 $\varphi(t) = -1$인 함수를 씌우면 $\mathfrak{R}(\varphi(A)) = 1$입니다. $\varepsilon$은 아무리 작아도 되므로 어떤 상수 $L$로도 (1)의 부등식을 얻을 수 없습니다. 뛰는 함수는 립시츠 상수를 갖지 않습니다.
:::

:::counterexample[절댓값의 상한으로 바꾸면]
정의에서 $\sup_a \langle \sigma, a \rangle$ 대신 $\sup_a |\langle \sigma, a \rangle|$를 쓰는 책도 있습니다. 그렇게 바꾸면 (1)은 그대로 성립하지 않습니다. $n = 1$, $A = \{0\}$이고 $\varphi$가 늘 $1$인 함수이면 $L = 0$으로 둘 수 있는데, 바꾼 양은 $A$에서 $0$, $\varphi(A) = \{1\}$에서 $1$입니다.
:::

## 확인 질문

:::check[$L = 0$이면 (1)은 무엇을 말합니까?]
모든 $\varphi_i$가 상수함수이므로 $\varphi(A)$는 점 하나이고, 점 하나의 라데마허 복잡도가 $0$이라는 말입니다.
:::

:::check[증명에서 립시츠 조건은 어디에 쓰였습니까?]
$\varphi_k(a_k) - \varphi_k(a'_k) \le L|a_k - a'_k|$인 곳 하나뿐입니다(유계를 보일 때를 빼고). 그러므로 $\varphi_k$는 $A$의 벡터들의 $k$번째 좌표로 나오는 수에서만 이 부등식을 만족하면 됩니다.
:::
