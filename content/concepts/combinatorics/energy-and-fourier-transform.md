---
title: 에너지와 푸리에 변환
title_en: Additive Energy and the Fourier Transform
aliases: [에너지의 푸리에 식, 네 원소 합의 표현의 개수, additive quadruples and the Fourier transform, fourth moment of Fourier coefficients]
kind: theorem
field: combinatorics
msc: ["11B30", "43A25"]
level: undergrad
summary: 유한 아벨군의 두 부분집합의 덧셈 에너지는 푸리에 계수의 절댓값의 제곱을 곱해 더한 것을 군의 원소의 개수로 나눈 값이다. 자명한 지표의 항만 남기면 에너지의 아래 어림이 나오고, 다른 계수가 모두 작으면 에너지가 이 어림에 가깝다는 것과 그 반대 방향을 부등식으로 적는다.
requires: [additive-energy, fourier-transform-on-finite-abelian-group, parseval-and-convolution-on-finite-abelian-group, group, number-groups, dual-group-of-finite-abelian-group, detecting-elements-with-characters, sum-over-a-finite-set-in-an-abelian-group, sum-over-a-finite-set, finite-sum-of-reals, complex-finite-sum, complex-field, complex-conjugate, modulus-of-complex-number, indicator-function, sumset, number-of-elements-is-unique, integers-modulo-n]
proof: full
sources:
  - ref: green-finite-field-models
    loc: "3. Uniformity, Lemma 3.2 와 그 앞뒤의 Remark 와 증명, p. 4"
    checked: original
    note: "출처는 원소가 p 개인 체 위의 벡터공간의 한 집합 A 에 대하여 에너지를 M(A) 로 쓴다. 증명의 첫 등식이 (2)에서 A = B 인 경우이고, Remark 의 부등식이 (3)에서 A = B 인 경우이다. 출처는 M(A) 를 A 와 A 의 합성곱의 제곱의 합으로 보고 파스발 등식을 쓰며, Remark 의 부등식은 코시–슈바르츠 부등식에서 나온다고 적는다. Lemma 3.2 의 두 부분이 (4)의 두 부등식에 해당하고, 상수를 나타내는 방법이 다르다."
  - ref: green-ruzsa-freiman-theorem
    loc: "3. The Bogolyubov-Chang argument, Proposition 3.1 의 증명, p. 8"
    checked: original
    note: "두 번 더하고 두 번 뺀 집합에 원소가 들어 있는지를 푸리에 계수의 절댓값의 네제곱과 지표의 값의 실수부의 합으로 판정한다. (1)에서 A = B 로 둔 식과 정규화만 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 유한 [[group|아벨군]]이고 $A, B \subseteq G$라 하자. 지표군 $\widehat{G}$와 $u_G$는 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]], 푸리에 변환과 읽는 약속은 [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]], 지시함수 $\chi_A$는 [[indicator-function|지시함수]]의 것이다. $E_{+}(A, B)$는 [[additive-energy|덧셈 에너지]], 곧 $a, a' \in A$, $b, b' \in B$이고 $a + b = a' + b'$인 $(a, a', b, b')$의 개수이다. 같은 항목의 표현의 수 $r_{A,B}(s)$는 [[parseval-and-convolution-on-finite-abelian-group|유한 아벨군 위의 파스발 등식과 합성곱]]의 (4)의 $(\chi_A \ast \chi_B)(s)$와 같은 수이다.

다음이 성립한다.

1. (네 원소로 쓰는 방법의 수) $x \in G$일 때 $a, a' \in A$, $b, b' \in B$이고
   $$
   a + b - a' - b' = x
   $$
   인 $(a, a', b, b')$의 개수를 $R(x)$라 하자. 그러면
   $$
   \begin{aligned}
   R(x) &= \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} |\widehat{\chi_A}(\lambda)|^2 \\
   &\qquad\quad \cdot |\widehat{\chi_B}(\lambda)|^2\,\lambda(x) \\
   &= \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} |\widehat{\chi_A}(\lambda)|^2 \\
   &\qquad\quad \cdot |\widehat{\chi_B}(\lambda)|^2 \operatorname{Re}\lambda(x)
   \end{aligned}
   $$
   이다. $R(x) \ne 0$인 것은 정확히 $x \in A + B + (-A) + (-B)$일 때이다.
2. (에너지)
   $$
   \begin{aligned}
   E_{+}(A, B) &= \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} |\widehat{\chi_A}(\lambda)|^2 \\
   &\qquad\quad \cdot |\widehat{\chi_B}(\lambda)|^2
   \end{aligned}
   $$
   이다. 특히 $E_{+}(A, A) = \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} |\widehat{\chi_A}(\lambda)|^4$이다.
3. (아래 어림)
   $$
   \frac{|A|^2\,|B|^2}{|G|} \le E_{+}(A, B)
   $$
   이다. 등호가 성립하는 것은 정확히 $u_G$가 아닌 모든 $\lambda \in \widehat{G}$에서 $\widehat{\chi_A}(\lambda) = 0$이거나 $\widehat{\chi_B}(\lambda) = 0$일 때이다.
4. (계수의 크기와 에너지)
   - (i) $M \ge 0$이 실수이고 $u_G$가 아닌 모든 $\lambda \in \widehat{G}$에서 $|\widehat{\chi_A}(\lambda)| \le M$이면
     $$
     E_{+}(A, B) \le \frac{|A|^2\,|B|^2}{|G|} + M^2\,|B|
     $$
     이다.
   - (ii) $\lambda \in \widehat{G}$이고 $\lambda \ne u_G$이면
     $$
     |\widehat{\chi_A}(\lambda)|^4 \le |G|\,E_{+}(A, A) - |A|^4
     $$
     이다.
:::

:::english
Let $G$ be a finite abelian group written additively and let $A, B \subseteq G$. The character group $\widehat{G}$ and $u_G$ are as in the entry on the character group of a finite abelian group, the Fourier transform and the reading convention are as in the entry on the Fourier transform on a finite abelian group, and the indicator function $\chi_A$ is as in the entry on indicator functions. $E_{+}(A, B)$ is the additive energy, that is, the number of $(a, a', b, b')$ with $a, a' \in A$, $b, b' \in B$ and $a + b = a' + b'$. The number of representations $r_{A,B}(s)$ of the same entry equals $(\chi_A \ast \chi_B)(s)$ in (4) of the entry on Parseval's identity and convolution on a finite abelian group.

The following hold.

1. (Number of ways to write with four elements) For $x \in G$ let $R(x)$ be the number of $(a, a', b, b')$ with $a, a' \in A$, $b, b' \in B$ and
   $$
   a + b - a' - b' = x.
   $$
   Then
   $$
   \begin{aligned}
   R(x) &= \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} |\widehat{\chi_A}(\lambda)|^2 \\
   &\qquad\quad \cdot |\widehat{\chi_B}(\lambda)|^2\,\lambda(x) \\
   &= \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} |\widehat{\chi_A}(\lambda)|^2 \\
   &\qquad\quad \cdot |\widehat{\chi_B}(\lambda)|^2 \operatorname{Re}\lambda(x).
   \end{aligned}
   $$
   We have $R(x) \ne 0$ exactly when $x \in A + B + (-A) + (-B)$.
2. (Energy)
   $$
   \begin{aligned}
   E_{+}(A, B) &= \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} |\widehat{\chi_A}(\lambda)|^2 \\
   &\qquad\quad \cdot |\widehat{\chi_B}(\lambda)|^2.
   \end{aligned}
   $$
   In particular $E_{+}(A, A) = \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} |\widehat{\chi_A}(\lambda)|^4$.
3. (Lower bound)
   $$
   \frac{|A|^2\,|B|^2}{|G|} \le E_{+}(A, B).
   $$
   Equality holds exactly when for every $\lambda \in \widehat{G}$ other than $u_G$ we have $\widehat{\chi_A}(\lambda) = 0$ or $\widehat{\chi_B}(\lambda) = 0$.
4. (Size of coefficients and energy)
   - (i) If $M \ge 0$ is a real number and $|\widehat{\chi_A}(\lambda)| \le M$ for all $\lambda \in \widehat{G}$ other than $u_G$, then
     $$
     E_{+}(A, B) \le \frac{|A|^2\,|B|^2}{|G|} + M^2\,|B|.
     $$
   - (ii) If $\lambda \in \widehat{G}$ and $\lambda \ne u_G$, then
     $$
     |\widehat{\chi_A}(\lambda)|^4 \le |G|\,E_{+}(A, A) - |A|^4.
     $$
:::

## 직관

$A$에서 두 개, $B$에서 두 개를 아무렇게나 골라 $a + b - a' - b'$을 계산하면 $|A|^2|B|^2$개의 값이 나옵니다. 이 값들이 $G$ 전체에 고르게 퍼진다면 한 원소에 $\frac{|A|^2|B|^2}{|G|}$번씩 떨어집니다. (3)은 원소 $0$에는 적어도 이 평균만큼 떨어진다고 말합니다. (2)에서 보면 이 평균은 자명한 지표 하나가 내는 몫이고, 나머지 지표의 몫은 모두 $0$ 이상이라 에너지를 늘리기만 합니다.

따라서 에너지가 평균보다 많이 크다면 까닭은 하나뿐입니다. 자명하지 않은 지표 가운데 계수가 큰 것이 있어야 합니다. (4)는 이것을 양쪽 방향의 부등식으로 적은 것입니다. 계수가 모두 작으면 에너지는 평균에 가깝고, 에너지가 평균에 가까우면 계수가 하나도 크지 않습니다.

(1)은 $0$이 아닌 자리까지 살핀 식입니다. $\lambda(x)$는 단위원 위의 수이므로 $x$가 큰 계수를 가진 지표들에서 $1$에 가까운 값을 가지면 합의 주요한 항들이 서로 지우지 않고, 그런 $x$는 $A + B + (-A) + (-B)$에 들어 있게 됩니다.

## 증명

:::idea
네 원소의 묶음 전체에서 $a + b - a' - b' = x$인 것만 지표로 골라낸다. 지표는 합을 곱으로 바꾸므로 네 변수에 대한 합이 네 계수의 곱으로 나뉘고, 뺀 쪽의 계수는 켤레가 되어 절댓값의 제곱이 된다.
:::

:::hint
[[detecting-elements-with-characters|지표로 원소를 골라내기]]의 (2)를 $X = A \times A \times B \times B$, $t = 1$에 써 보라.
:::

:::hint
(3)과 (4)에서는 (2)의 합을 $u_G$의 항과 나머지로 나눈다. 나머지 항은 모두 $0$ 이상이다.
:::

:::proof
합의 성질의 번호는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. $\alpha = \widehat{\chi_A}$, $\beta = \widehat{\chi_B}$로 쓰자. [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]]의 (3)과 켤레의 성질에 의해 $\alpha(\lambda) = \sum_{a \in A} \overline{\lambda(a)}$이고 $\overline{\alpha(\lambda)} = \sum_{a \in A} \lambda(a)$이며, $B$와 $\beta$에서도 마찬가지이다.

**(1)** $X$를 $a, a' \in A$, $b, b' \in B$인 $(a, a', b, b')$ 전체의 집합이라 하고 $p(a, a', b, b') = a + b - a' - b'$이라 하자. $\lambda \in \widehat{G}$이면
$$
\begin{aligned}
&\lambda(a + b - a' - b') \\
&\quad = \lambda(a)\,\overline{\lambda(a')}\,\lambda(b)\,\overline{\lambda(b')}
\end{aligned}
$$
이므로, 합의 성질 (9)와 (10)을 거듭 쓰면 함수 $\lambda \circ p$의 $X$ 위의 합은 $\overline{\alpha(\lambda)}\,\alpha(\lambda)\,\overline{\beta(\lambda)}\,\beta(\lambda) = |\alpha(\lambda)|^2\,|\beta(\lambda)|^2$이다([[modulus-of-complex-number|복소수의 절댓값]]의 (2)). 지표로 원소를 골라내기의 (2)를 $X$, $p$, 값이 늘 $1$인 $t$에 쓰면
$$
R(x) = \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} |\alpha(\lambda)|^2\,|\beta(\lambda)|^2\,\overline{\lambda(x)}
$$
이다. $\chi_A$, $\chi_B$는 실숫값이므로 유한 아벨군 위의 푸리에 변환의 (4)의 (iv)에 의해 $|\alpha(\overline{\lambda})| = |\alpha(\lambda)|$이고 $|\beta(\overline{\lambda})| = |\beta(\lambda)|$이다. [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (5)로 $\lambda$를 $\overline{\lambda}$로 바꾸어 더하면 첫째 식을 얻는다. 왼쪽 변은 실수이므로 오른쪽 변의 실수부와 같고, $|\alpha(\lambda)|^2\,|\beta(\lambda)|^2$은 실수이므로 둘째 식을 얻는다([[complex-finite-sum|복소수의 유한 합]]의 (1)). $R(x) \ne 0$인 것은 $x = a + b + (-a') + (-b')$인 $a, a' \in A$, $b, b' \in B$가 있는 것이고, 이것은 $x \in A + B + (-A) + (-B)$라는 것이다([[sumset|덧셈집합]]의 정의).

**(2)** $a + b = a' + b'$인 것은 $a + b - a' - b' = 0$인 것과 같으므로 $E_{+}(A, B) = R(0)$이다. $\lambda(0) = 1$이므로 (1)에서 나온다.

**(3)** (2)의 합의 항은 모두 $0$ 이상인 실수이고, $u_G$의 항은 $|A|^2\,|B|^2$이다. 따라서 $u_G$의 항만 남기면 부등식을 얻는다([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)). 등호가 성립하는 것은 나머지 항의 합이 $0$일 때이고, $0$ 이상인 실수들의 합이 $0$인 것은 모두 $0$일 때이다. $|\alpha(\lambda)|^2\,|\beta(\lambda)|^2 = 0$인 것은 정확히 $\alpha(\lambda) = 0$이거나 $\beta(\lambda) = 0$일 때이다.

**(4)** (i) $u_G$가 아닌 $\lambda$에서 $|\alpha(\lambda)|^2\,|\beta(\lambda)|^2 \le M^2\,|\beta(\lambda)|^2$이고, [[parseval-and-convolution-on-finite-abelian-group|유한 아벨군 위의 파스발 등식과 합성곱]]의 (1)에 의해 $|\beta(\lambda)|^2$의 $\widehat{G}$ 위의 합은 $|G|\,|B|$이다. 따라서
$$
\begin{aligned}
|G|\,E_{+}(A, B) &\le |A|^2\,|B|^2 \\
&\qquad + M^2\,|G|\,|B|
\end{aligned}
$$
이고, $|G|$로 나누면 된다. (ii) (2)에서 $B = A$로 두면 $|G|\,E_{+}(A, A)$는 $|\alpha(\lambda)|^4$의 합이다. 이 합은 $u_G$의 항 $|A|^4$과 주어진 $\lambda$의 항을 더한 것 이상이다.
:::

## 예시와 반례

:::example[법 5의 정수에서 두 가지로 센 에너지]
$G = \mathbb{Z}_5$, $A = \{[0], [1]\}$이라 합시다. 두 원소의 합은 $[0]$이 한 번, $[1]$이 두 번, $[2]$가 한 번 나오므로 $E_{+}(A, A) = 1 + 4 + 1 = 6$입니다. (3)의 아래 어림은 $\frac{16}{5} = 3.2$입니다. 푸리에 계수로는 $|\widehat{\chi_A}(\lambda_r)|^2 = |1 + \omega_5^{-r}|^2 = 2 + 2\cos\frac{2\pi r}{5}$입니다. 이 다섯 수의 제곱의 합은 $5 \cdot 4 + 0 + 4 \cdot \frac{5}{2} = 30$이고, $5$로 나누면 $6$입니다.
:::

:::example[부분군의 에너지]
$H$가 $G$의 부분군이면 $a, a', b \in H$를 아무렇게나 골라도 $b' = a + b - a'$이 $H$에 들어 있으므로 $E_{+}(H, H) = |H|^3$입니다. 이것은 덧셈 에너지의 (3)의 (i)에서 원소가 $|H|$개인 집합이 가질 수 있는 가장 큰 값입니다. (3)의 아래 어림은 $\frac{|H|^4}{|G|}$이므로, $H \ne G$이면 두 값은 $\frac{|G|}{|H|}$배만큼 벌어집니다. $H = G$이면 등호입니다.
:::

:::counterexample[계수가 작다는 조건을 자명한 지표까지 넓히면]
(4)의 (i)에서 조건을 $u_G$까지 요구하면 쓸모가 없어집니다. $\widehat{\chi_A}(u_G) = |A|$이므로 $M \ge |A|$가 되어야 하고, $A$, $B$가 공집합이 아니면 이때 오른쪽은 $|A|^2|B|$보다 커집니다. 그런데 [[additive-energy|덧셈 에너지]]의 (3)의 (i)에 의해 $E_{+}(A, B)$는 언제나 $|A|^2|B|$ 이하입니다.
:::

## 확인 질문

:::check[$A = \{[0], [2]\}$, $B = \{[0], [1]\}$이고 $G = \mathbb{Z}_4$이면 (3)은 등호일까요?]
그렇습니다. 네 합 $[0], [1], [2], [3]$이 모두 다르므로 $E_{+}(A, B) = 4$이고 $\frac{4 \cdot 4}{4} = 4$입니다. 계수로 보면 $\widehat{\chi_A}(\lambda_1) = \widehat{\chi_A}(\lambda_3) = 0$이고 $\widehat{\chi_B}(\lambda_2) = 0$입니다.
:::

:::check[$A$가 한 점 집합이면 (2)는 무엇을 말하나요?]
모든 지표에서 $|\widehat{\chi_A}(\lambda)| = 1$이므로 (2)의 오른쪽은 $\frac{1}{|G|}\sum_{\lambda}|\widehat{\chi_B}(\lambda)|^2 = |B|$입니다. 왼쪽도 $a = a'$이므로 $b = b'$인 경우만 세어 $|B|$입니다. 파스발 등식이 에너지의 식의 특별한 경우인 셈입니다.
:::
