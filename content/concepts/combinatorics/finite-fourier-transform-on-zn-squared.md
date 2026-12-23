---
title: 법 n 의 정수의 순서쌍 위의 유한 푸리에 변환과 전단 사상
title_en: Finite Fourier Transform on Pairs of Integers Modulo n, and Shears
aliases: [유한 푸리에 변환, 유한 푸리에 변환의 파스발 등식, 전단 사상, finite Fourier transform, Fourier analysis on the discrete torus, shear map]
kind: proposition
field: combinatorics
msc: ["43A25", "05C50"]
level: undergrad
summary: "법 n 의 정수의 순서쌍 위의 복소함수에 1 의 n제곱근으로 유한 푸리에 변환을 정한다. 변환은 제곱의 합을 n² 배로 바꾸고, 한 좌표에 다른 좌표의 2배를 더하는 전단 사상은 변환한 쪽에서 다른 좌표의 전단과 절댓값이 1 인 수의 곱이 된다."
requires: [function, injective-surjective-bijective, inverse-function, cartesian-product, integers-modulo-n, ring-examples, roots-of-unity, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, complex-finite-sum, addition-law-of-complex-exponential, cosine-and-sine, definition-of-pi, group-homomorphism, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, sums-over-a-finite-group]
proof: full
sources:
  - ref: afp-expander-graphs
    loc: "ω_F 의 정의와 ω\\<^sub>F_simps, ω\\<^sub>F_cong, Expander_Graphs_MGG.thy:211–236; FT 의 정의와 FT_altdef, Expander_Graphs_MGG.thy:276–280; parseval, Expander_Graphs_MGG.thy:301–375; plancharel, Expander_Graphs_MGG.thy:377–389; FT_sheer_aux, FT_sheer, Expander_Graphs_MGG.thy:435–503"
    checked: original
    note: "출처의 ω_F(x) 는 cis(2πx/m) 이고 FT f v 는 f 와 ω_F 의 내적이어서 (3) 앞의 변환과 같은 식이다. parseval 이 (3)의 앞의 식, plancharel 이 뒤의 식이며 출처는 m² 을 오른쪽의 분모에 둔다. (2)는 parseval 의 증명 안에서 '1' 로 이름 붙인 등식이고, 출처는 1 − ω_F(z) 를 곱해 이웃한 항을 지우고 이 항목은 더하는 자리를 하나 옮긴다. FT_sheer 의 네 식은 2 자리에 임의의 정수 c 를 둔 꼴이고, c = 2 로 둔 것이 (5)이다. 출처는 정수의 순서쌍 위의 주기함수로 다루고 이 항목은 법 n 의 정수의 순서쌍 위의 함수로 다룬다. (7)의 인수 1 + ex_n(A) 는 출처 hoory_8_7(같은 파일 :1086–1092)의 1 + ω_F 이다."
  - ref: nica-spectral-graph-theory
    loc: "7절 Characters 의 Characters of finite abelian groups 의 Example 7.2, p.38; Theorem 7.5 와 Corollary 7.6, p.39"
    checked: original
    note: "Example 7.2 는 덧셈군 ℤ_n 의 지표 n 개를 e^{2πika/n} 으로 적는다. (2)는 Theorem 7.5(자명하지 않은 지표의 값의 합은 0)의 ℤ_n 의 경우이고, 옮겨 더해도 합이 같다는 증명도 같다. Corollary 7.6 은 지표들이 직교기저를 이룬다는 진술이며 (3)의 바탕이 되는 사실이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
법 $n$의 정수 $\mathbb{Z}_n$과 동치류 $[k]$, 그 덧셈과 곱셈은 [[integers-modulo-n|법 n의 정수]]의 것이고, $\mathbb{Z}_n$은 이 연산으로 환이다([[ring-examples|환의 예]]). $A \in \mathbb{Z}_n$에 대하여 $2A$는 $A + A$, 곧 $[2]A$이다. $\omega_n = \exp(2\pi i / n)$은 [[roots-of-unity|1 의 거듭제곱근]], 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]], $\cos$은 [[cosine-and-sine|코사인과 사인]]의 것이다. 복소수 값의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]], 실수 값의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이다.

$n$은 자연수이고 $Z = \mathbb{Z}_n \times \mathbb{Z}_n$이다. 1 의 거듭제곱근의 (3)에 의해, 모든 정수 $k$에서 $\operatorname{ex}_n([k]) = \omega_n^k$인 함수 $\operatorname{ex}_n : \mathbb{Z}_n \to \mathbb{C}$가 정확히 하나 있다.

**유한 푸리에 변환.** 함수 $f : Z \to \mathbb{C}$의 **유한 푸리에 변환**(finite Fourier transform) $\mathsf{DF}f : Z \to \mathbb{C}$를 $(A, B) \in Z$에서
$$
\begin{aligned}
&\mathsf{DF}f(A, B) \\
&\quad = \sum_{(P, Q) \in Z} f(P, Q)\,\overline{\operatorname{ex}_n(AP + BQ)}
\end{aligned}
$$
로 정한다.

**전단 사상.** $C \in \mathbb{Z}_n$마다 함수 $Z \to Z$ 둘을 정한다. 하나는 $(P, Q)$에서의 값이 $(P + 2Q + C, Q)$이고, 다른 하나는 $(P, Q + 2P + C)$이다. 이 함수들을 $Z$의 **전단 사상**(shear)이라 한다.

다음이 성립한다. 아래에서 $f, g : Z \to \mathbb{C}$는 함수이고 $A, B, C, P, Q \in \mathbb{Z}_n$이다.

1. ($\operatorname{ex}_n$의 계산) $\operatorname{ex}_n(P + Q) = \operatorname{ex}_n(P)\operatorname{ex}_n(Q)$, $\operatorname{ex}_n([0]) = 1$, $\operatorname{ex}_n(-P) = \overline{\operatorname{ex}_n(P)}$, $|\operatorname{ex}_n(P)| = 1$이다.
2. (한 좌표의 합) $\sum_{P \in \mathbb{Z}_n} \operatorname{ex}_n(AP)$는 $A = [0]$이면 $n$이고, $A \ne [0]$이면 $0$이다.
3. (파스발 등식)
   $$
   \begin{aligned}
   &\sum_{(A, B) \in Z} \mathsf{DF}f(A, B)\,\overline{\mathsf{DF}g(A, B)} \\
   &\quad = n^2 \sum_{(P, Q) \in Z} f(P, Q)\,\overline{g(P, Q)}
   \end{aligned}
   $$
   이다. 특히
   $$
   \begin{aligned}
   &\sum_{(A, B) \in Z} |\mathsf{DF}f(A, B)|^2 \\
   &\quad = n^2 \sum_{(P, Q) \in Z} |f(P, Q)|^2
   \end{aligned}
   $$
   이다.
4. (합과 원점에서의 값) $\mathsf{DF}(f + g) = \mathsf{DF}f + \mathsf{DF}g$이고 $\mathsf{DF}f([0], [0]) = \sum_{(P, Q) \in Z} f(P, Q)$이다. 여기서 함수의 합은 값끼리 더한 함수이다.
5. (전단 사상) 전단 사상은 모두 $Z$에서 $Z$로의 전단사이다. $(P, Q)$에서의 값이 $f(P + 2Q + C, Q)$인 함수를 $f_1$, $f(P, Q + 2P + C)$인 함수를 $f_2$라 하면
   $$
   \begin{aligned}
   &\mathsf{DF}f_1(A, B) \\
   &\quad = \operatorname{ex}_n(CA)\,\mathsf{DF}f(A, B - 2A), \\
   &\mathsf{DF}f_2(A, B) \\
   &\quad = \operatorname{ex}_n(CB)\,\mathsf{DF}f(A - 2B, B)
   \end{aligned}
   $$
   이다.
6. ($1 + \operatorname{ex}_n$의 크기) 모든 정수 $a$에서 $|1 + \operatorname{ex}_n([a])| = 2\left|\cos\dfrac{\pi a}{n}\right|$이다.
7. (전단 둘의 합) $(P, Q)$에서의 값이 $f(P + 2Q, Q) + f(P + 2Q + [1], Q)$인 함수를 $g_1$, $f(P, Q + 2P) + f(P, Q + 2P + [1])$인 함수를 $g_2$라 하면
   $$
   \begin{aligned}
   &|\mathsf{DF}g_1(A, B)| \\
   &\quad = |1 + \operatorname{ex}_n(A)| \\
   &\qquad\quad \cdot |\mathsf{DF}f(A, B - 2A)|, \\
   &|\mathsf{DF}g_2(A, B)| \\
   &\quad = |1 + \operatorname{ex}_n(B)| \\
   &\qquad\quad \cdot |\mathsf{DF}f(A - 2B, B)|
   \end{aligned}
   $$
   이다.
:::

:::english
The integers modulo $n$, the classes $[k]$ and their ring operations, $\omega_n = \exp(2\pi i/n)$, conjugates, moduli, the cosine, and sums over finite sets are as in the corresponding entries. For $A \in \mathbb{Z}_n$, $2A$ means $A + A = [2]A$.

Let $n$ be a natural number and $Z = \mathbb{Z}_n \times \mathbb{Z}_n$. There is exactly one function $\operatorname{ex}_n : \mathbb{Z}_n \to \mathbb{C}$ with $\operatorname{ex}_n([k]) = \omega_n^k$ for all integers $k$.

**Finite Fourier transform.** The finite Fourier transform $\mathsf{DF}f : Z \to \mathbb{C}$ of a function $f : Z \to \mathbb{C}$ is defined by
$$
\begin{aligned}
&\mathsf{DF}f(A, B) \\
&\quad = \sum_{(P, Q) \in Z} f(P, Q)\,\overline{\operatorname{ex}_n(AP + BQ)}.
\end{aligned}
$$

**Shears.** For each $C \in \mathbb{Z}_n$ we define two functions $Z \to Z$: one has the value $(P + 2Q + C, Q)$ at $(P, Q)$, the other the value $(P, Q + 2P + C)$. These functions are called the shears of $Z$.

The following hold, where $f, g : Z \to \mathbb{C}$ are functions and $A, B, C, P, Q \in \mathbb{Z}_n$.

1. (Rules for $\operatorname{ex}_n$) $\operatorname{ex}_n(P + Q) = \operatorname{ex}_n(P)\operatorname{ex}_n(Q)$, $\operatorname{ex}_n([0]) = 1$, $\operatorname{ex}_n(-P) = \overline{\operatorname{ex}_n(P)}$, and $|\operatorname{ex}_n(P)| = 1$.
2. (Sum over one coordinate) $\sum_{P \in \mathbb{Z}_n} \operatorname{ex}_n(AP)$ is $n$ if $A = [0]$, and $0$ if $A \ne [0]$.
3. (Parseval's identity)
   $$
   \begin{aligned}
   &\sum_{(A, B) \in Z} \mathsf{DF}f(A, B)\,\overline{\mathsf{DF}g(A, B)} \\
   &\quad = n^2 \sum_{(P, Q) \in Z} f(P, Q)\,\overline{g(P, Q)}.
   \end{aligned}
   $$
   In particular
   $$
   \begin{aligned}
   &\sum_{(A, B) \in Z} |\mathsf{DF}f(A, B)|^2 \\
   &\quad = n^2 \sum_{(P, Q) \in Z} |f(P, Q)|^2.
   \end{aligned}
   $$
4. (Sums, and the value at the origin) $\mathsf{DF}(f + g) = \mathsf{DF}f + \mathsf{DF}g$ and $\mathsf{DF}f([0], [0]) = \sum_{(P, Q) \in Z} f(P, Q)$. Here a sum of functions is taken value by value.
5. (Shears) Every shear is a bijection from $Z$ to $Z$. If $f_1$ is the function with value $f(P + 2Q + C, Q)$ at $(P, Q)$, and $f_2$ the one with value $f(P, Q + 2P + C)$, then
   $$
   \begin{aligned}
   &\mathsf{DF}f_1(A, B) \\
   &\quad = \operatorname{ex}_n(CA)\,\mathsf{DF}f(A, B - 2A), \\
   &\mathsf{DF}f_2(A, B) \\
   &\quad = \operatorname{ex}_n(CB)\,\mathsf{DF}f(A - 2B, B).
   \end{aligned}
   $$
6. (The size of $1 + \operatorname{ex}_n$) For every integer $a$, $|1 + \operatorname{ex}_n([a])| = 2\left|\cos\dfrac{\pi a}{n}\right|$.
7. (Sums of two shears) If $g_1$ is the function with value $f(P + 2Q, Q) + f(P + 2Q + [1], Q)$ at $(P, Q)$, and $g_2$ the one with value $f(P, Q + 2P) + f(P, Q + 2P + [1])$, then
   $$
   \begin{aligned}
   &|\mathsf{DF}g_1(A, B)| \\
   &\quad = |1 + \operatorname{ex}_n(A)| \\
   &\qquad\quad \cdot |\mathsf{DF}f(A, B - 2A)|, \\
   &|\mathsf{DF}g_2(A, B)| \\
   &\quad = |1 + \operatorname{ex}_n(B)| \\
   &\qquad\quad \cdot |\mathsf{DF}f(A - 2B, B)|.
   \end{aligned}
   $$
:::

## 직관

$n$행 $n$열로 늘어선 칸마다 복소수가 하나씩 적혀 있다고 합시다. 오른쪽 끝을 넘으면 왼쪽으로, 위쪽 끝을 넘으면 아래쪽으로 돌아오는 판입니다. 유한 푸리에 변환은 이 판을 규칙적으로 도는 무늬 $\operatorname{ex}_n(AP + BQ)$들과 견주어, 무늬 $(A, B)$가 얼마나 들어 있는지를 다시 $n$행 $n$열의 판에 적습니다. (3)은 두 판에서 절댓값의 제곱의 합이 $n^2$배 차이밖에 나지 않는다고 말합니다. 그래서 함수의 크기에 관한 물음은 어느 판에서 다루어도 됩니다.

전단 사상은 판의 각 줄을 그 줄의 번호의 $2$배만큼 옆으로 미는 것입니다. 원래 판에서는 칸들이 뒤섞이지만, (5)를 보면 변환한 판에서도 하는 일은 또 다른 전단이고, 거기에 절댓값이 $1$인 수가 곱해질 뿐입니다. 한 칸을 더 밀어도($C = [1]$) 바뀌는 것은 그 곱해지는 수뿐입니다. 그래서 $C = [0]$과 $C = [1]$인 두 전단을 더하면 변환한 판에는 $1 + \operatorname{ex}_n(A)$라는 인수가 생깁니다. (6)에 의해 이 인수는 $a/n$이 $\frac{1}{2}$에 가까우면 작습니다. 두 전단이 서로 지우는 곳이 생기는 것이고, 이 단원의 확장 그래프는 이 지워짐을 이용합니다.

## 증명

:::idea
(2)는 합하는 자리를 하나 옮겨도 합이 같다는 것에서 나옵니다. (3)은 양변을 풀어 쓴 뒤 합의 순서를 바꾸면 (2)가 대부분의 항을 지웁니다. (5)는 전단 사상으로 합의 변수를 바꾸고 지수를 정리한 것이며, (6)은 $1 + \exp(i\theta)$에서 $\exp(i\theta/2)$를 묶어 냅니다.
:::

:::hint
(5)에서 $P' = P + 2Q + C$로 두면 $AP + BQ$는 $P'$과 $Q$의 어떤 식이 되나요?
:::

:::proof
**(1)** $P = [k]$, $Q = [l]$이면 $P + Q = [k + l]$이다. $\operatorname{ex}_n(P + Q) = \omega_n^{k + l} = \omega_n^k \omega_n^l$이고 $\operatorname{ex}_n([0]) = \omega_n^0 = 1$이다. [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\omega_n^k = \exp(2\pi i k/n)$이므로, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해 $|\operatorname{ex}_n(P)| = 1$이고 $\overline{\operatorname{ex}_n(P)} = \exp(-2\pi i k/n) = \omega_n^{-k} = \operatorname{ex}_n(-P)$이다.

**(2)** $S = \sum_{P \in \mathbb{Z}_n} \operatorname{ex}_n(AP)$로 두자. $A = [0]$이면 모든 항이 $1$이고 [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 항이 $n$개이므로, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iii)과 [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 $S = n$이다. $A = [a] \ne [0]$이라 하자. [[sums-over-a-finite-group|유한군 위의 합]]의 (1)을 덧셈군 $\mathbb{Z}_n$에 쓰면 $P$를 $P + [1]$로 바꾸어도 합이 같다. $A(P + [1]) = AP + A$이므로 (1)에 의해
$$
S = \sum_{P \in \mathbb{Z}_n} \operatorname{ex}_n(AP + A) = \operatorname{ex}_n(A)\,S
$$
이다. $n \nmid a$이므로 1 의 거듭제곱근의 (1)에 의해 $\operatorname{ex}_n(A) = \exp(2\pi i a/n) \ne \exp(0) = 1$이다. 따라서 $S = 0$이다.

**(3)** (1)에 의해
$$
\begin{aligned}
&\overline{\operatorname{ex}_n(AP + BQ)}\,\operatorname{ex}_n(AP' + BQ') \\
&\quad = \operatorname{ex}_n(A(P' - P)) \\
&\qquad\quad \cdot \operatorname{ex}_n(B(Q' - Q))
\end{aligned}
$$
이다. 켤레는 덧셈을 지키는 준동형이고 $\overline{\overline{z}} = z$이므로([[complex-conjugate|켤레복소수]]의 (1), (2)), 아벨군 값의 유한집합 위의 합의 (5)의 (i)과 (10)으로 왼쪽 변의 항을 $(P, Q), (P', Q') \in Z$ 위의 합으로 풀고, (9)로 합의 순서를 바꾸면 왼쪽 변은
$$
\sum_{(P, Q)} \sum_{(P', Q')} f(P, Q)\,\overline{g(P', Q')}\,T
$$
이다. 여기서 $T$는 $\sum_{(A, B) \in Z} \operatorname{ex}_n(A(P' - P))\operatorname{ex}_n(B(Q' - Q))$이고, 같은 항목의 (10)에 의해 두 합 $\sum_{A} \operatorname{ex}_n(A(P' - P))$와 $\sum_{B} \operatorname{ex}_n(B(Q' - Q))$의 곱이다. (2)에 의해 $T$는 $(P', Q') = (P, Q)$이면 $n^2$이고, 아니면 두 인수 가운데 하나가 $0$이므로 $0$이다. 안쪽 합은 한 항만 남아(같은 항목의 (4)의 (iv)) $n^2 f(P, Q)\,\overline{g(P, Q)}$이고, $n^2$을 밖으로 내면((6)의 (i)) 첫 식을 얻는다.

$g = f$로 두면 [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $z\overline{z} = |z|^2$이다. 복소수의 유한 합의 (6)에 의해 실수 항의 합은 어느 쪽으로 읽어도 같으므로 둘째 식을 얻는다.

**(4)** 앞의 식은 아벨군 값의 유한집합 위의 합의 (4)의 (i)이다. $A = B = [0]$이면 $\operatorname{ex}_n(AP + BQ) = \operatorname{ex}_n([0]) = 1$이므로 뒤의 식을 얻는다.

**(5)** $(P, Q)$에서의 값이 $(P + 2Q + C, Q)$인 함수 $\sigma$와 $(P - 2Q - C, Q)$인 함수는 서로 역함수이다. 따라서 $\sigma$는 [[injective-surjective-bijective|전단사]]이고, 다른 전단 사상도 좌표의 역할을 바꾸면 마찬가지이다. $(P', Q) = \sigma(P, Q)$로 두면 $P = P' - 2Q - C$이고
$$
\begin{aligned}
&AP + BQ \\
&\quad = AP' - 2AQ - CA + BQ \\
&\quad = \bigl(AP' + (B - 2A)Q\bigr) - CA
\end{aligned}
$$
이다. (1)에 의해
$$
\begin{aligned}
&\overline{\operatorname{ex}_n(AP + BQ)} \\
&\quad = \operatorname{ex}_n(CA) \\
&\qquad\quad \cdot \overline{\operatorname{ex}_n(AP' + (B - 2A)Q)}
\end{aligned}
$$
이다. $f_1(P, Q) = f(P', Q)$이므로, 아벨군 값의 유한집합 위의 합의 (3)으로 합을 $(P', Q)$ 위의 합으로 옮기고 (6)의 (i)로 $\operatorname{ex}_n(CA)$를 밖으로 내면 첫 식을 얻는다. 둘째 식은 $Q' = Q + 2P + C$로 두면
$$
\begin{aligned}
&AP + BQ \\
&\quad = \bigl((A - 2B)P + BQ'\bigr) - CB
\end{aligned}
$$
이므로 같은 계산으로 얻는다.

**(6)** $\theta = \pi a/n$으로 두자. $\operatorname{ex}_n([a]) = \exp(2i\theta)$이고, 복소 지수함수의 덧셈 법칙의 (1)과 [[cosine-and-sine|코사인과 사인]]의 (1), (3)에 의해
$$
\begin{aligned}
&1 + \exp(2i\theta) \\
&\quad = \exp(i\theta)\bigl(\exp(-i\theta) + \exp(i\theta)\bigr) \\
&\quad = \exp(i\theta) \cdot 2\cos\theta
\end{aligned}
$$
이다. 복소수의 절댓값의 (3), (5)와 $|\exp(i\theta)| = 1$에 의해 이 수의 절댓값은 $2|\cos\theta|$이다.

**(7)** $g_1$은 $C = [0]$과 $C = [1]$일 때의 $f_1$의 합이므로, (4)와 (5)에 의해
$$
\begin{aligned}
&\mathsf{DF}g_1(A, B) \\
&\quad = \bigl(1 + \operatorname{ex}_n(A)\bigr)\,\mathsf{DF}f(A, B - 2A)
\end{aligned}
$$
이다. 양변의 절댓값을 잡으면 복소수의 절댓값의 (3)에 의해 첫 식이다. $g_2$도 같은 방법으로 얻는다.
:::

## 예시와 반례

:::example[n = 3 에서 한 점에만 값이 있는 함수]
$n = 3$이고 $f$는 $([1], [0])$에서 $1$, 나머지에서 $0$이라 합시다. $\mathsf{DF}f(A, B) = \overline{\operatorname{ex}_3(A)}$이므로 아홉 값의 절댓값이 모두 $1$이고, 그 제곱의 합은 $9 = 3^2 \cdot 1$입니다. (3)의 둘째 식 그대로입니다.

이 $f$에서 $f_1(P, Q) = f(P + 2Q, Q)$를 봅시다($C = [0]$). $f_1(P, Q)$가 $1$이려면 $Q = [0]$, $P = [1]$이어야 하므로 $f_1 = f$입니다. (5)의 오른쪽 $\mathsf{DF}f(A, B - 2A)$도 $B$에 무관한 값 $\overline{\operatorname{ex}_3(A)}$이니 맞습니다. 한편 $f_2(P, Q) = f(P, Q + 2P)$는 $P = [1]$, $Q = [-2] = [1]$에서만 $1$이고, $\mathsf{DF}f_2(A, B) = \overline{\operatorname{ex}_3(A + B)}$입니다. $\mathsf{DF}f(A - 2B, B) = \overline{\operatorname{ex}_3(A - 2B)}$와 견주면 $[-2] = [1]$이므로 같습니다.
:::

:::example[n = 4 에서 전단 둘이 서로 지우는 자리]
$n = 4$이면 $\operatorname{ex}_4([a]) = i^a$입니다. $a = 0, 1, 2, 3$에서 $|1 + i^a|$는 $2, \sqrt{2}, 0, \sqrt{2}$이고, (6)의 $2|\cos(\pi a/4)|$와 같습니다. 그래서 (7)의 $g_1$은 어떤 $f$에서 시작해도 $\mathsf{DF}g_1([2], B) = 0$입니다.
:::

:::counterexample[n 이 짝수이면 1 + ex_n 의 값이 0 이 되는 곳이 있고, n = 3 이면 없다]
$n = 2m$이면 $\operatorname{ex}_n([m]) = -1$이어서 $1 + \operatorname{ex}_n([m]) = 0$입니다. $n = 3$이면 $|1 + \operatorname{ex}_3([1])| = 2\cos(\pi/3) = 1$이고 $|1 + \operatorname{ex}_3([2])| = 1$이므로 $0$이 되는 곳이 없습니다. 전단 둘이 "서로 지운다"는 말은 이 인수가 $2$보다 작아진다는 뜻이고, 언제나 $0$이 되는 자리가 있다는 뜻이 아닙니다.
:::

## 확인 질문

:::check[n = 1 이면 (2)와 (3)은 무엇을 말하나요?]
$\mathbb{Z}_1 = \{[0]\}$이므로 $Z$의 원소는 하나이고 $\mathsf{DF}f = f$입니다. (2)는 $A = [0]$인 경우만 있고 합은 $1$입니다. (3)은 양변이 같은 수 $f\,\overline{g}$라는 말입니다.
:::

:::check[(5)에서 f₁ 은 첫째 좌표를 미는데, 변환한 쪽에서는 왜 둘째 좌표가 바뀔까요?]
합의 변수를 바꾸면 $P$ 자리에 $P' - 2Q - C$가 들어갑니다. $A$에 곱해진 $-2Q$가 $BQ$와 합쳐져 $Q$의 계수가 $B - 2A$가 됩니다. 곧 첫째 좌표를 $Q$에 비례해 민 일이 $Q$와 짝을 이루는 둘째 좌표 $B$에 나타납니다. $C$는 $P$, $Q$와 무관한 항 $-CA$를 만들므로 $\operatorname{ex}_n(CA)$로 묶여 나옵니다.
:::
